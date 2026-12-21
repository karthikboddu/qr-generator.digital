// Called by the Android app after a Google Play purchase of a Pro pass.
// Checks the purchase with Google, then extends the user's Pro plan.
// The app consumes the purchase only after this returns success.
// Self-contained: paste this whole file into the Supabase Dashboard editor, or deploy with the CLI.
//
// Secrets (Edge Functions > Secrets):
//   GOOGLE_PLAY_SERVICE_ACCOUNT_JSON  the whole JSON key of a Google Cloud service account
//                                     that has access to the app in Play Console
//   GOOGLE_PLAY_PACKAGE_NAME          optional, defaults to cloud.qrgenerator.app

import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

/** Play product IDs → Pro period and the amount recorded (paise). Keep in sync with PRO_PRODUCTS in the app. */
const PLAY_PRODUCTS: Record<string, { period: 'monthly' | 'yearly'; amount: number }> = {
  pro_month_pass: { period: 'monthly', amount: 49900 },
  pro_year_pass: { period: 'yearly', amount: 499900 },
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function env(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing secret ${name}`);
  return value;
}

function adminClient() {
  return createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), {
    auth: { persistSession: false },
  });
}

async function requestUser(req: Request) {
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!token) return null;
  const { data, error } = await adminClient().auth.getUser(token);
  return error ? null : data.user;
}

// ---------- Google OAuth with a service account (JWT bearer grant) ----------

function base64url(bytes: Uint8Array | string): string {
  const raw = typeof bytes === 'string' ? new TextEncoder().encode(bytes) : bytes;
  let bin = '';
  for (const b of raw) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function pemToDer(pem: string): ArrayBuffer {
  const body = pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const bin = atob(body);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out.buffer;
}

let cachedToken: { value: string; expires: number } | null = null;

async function googleAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expires > Date.now() + 60_000) return cachedToken.value;
  const sa = JSON.parse(env('GOOGLE_PLAY_SERVICE_ACCOUNT_JSON'));
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = base64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/androidpublisher',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    }),
  );
  const key = await crypto.subtle.importKey(
    'pkcs8',
    pemToDer(sa.private_key),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(`${header}.${claims}`)));
  const assertion = `${header}.${claims}.${base64url(signature)}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }),
  });
  if (!res.ok) throw new Error(`Google token error ${res.status}: ${await res.text()}`);
  const data = await res.json();
  cachedToken = { value: data.access_token, expires: Date.now() + data.expires_in * 1000 };
  return data.access_token;
}

type ProductPurchase = {
  purchaseState?: number; // 0 purchased, 1 cancelled, 2 pending
  consumptionState?: number;
  orderId?: string;
  obfuscatedExternalAccountId?: string;
  purchaseType?: number; // 0 test, 1 promo, 2 rewarded; absent for real purchases
};

async function getPurchase(packageName: string, productId: string, token: string): Promise<ProductPurchase | null> {
  const url =
    `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${encodeURIComponent(packageName)}` +
    `/purchases/products/${encodeURIComponent(productId)}/tokens/${encodeURIComponent(token)}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${await googleAccessToken()}` } });
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error(`Play API error ${res.status}: ${await res.text()}`);
  return await res.json();
}

// ---------------------------------------------------------------------------

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  try {
    const user = await requestUser(req);
    if (!user) return json({ error: 'Please sign in.' }, 401);

    const body = await req.json().catch(() => ({}));
    const productId = String(body.productId ?? '');
    const purchaseToken = String(body.purchaseToken ?? '');
    const product = PLAY_PRODUCTS[productId];
    if (!product || !purchaseToken) return json({ error: 'Unknown product or missing purchase.' }, 400);

    const packageName = Deno.env.get('GOOGLE_PLAY_PACKAGE_NAME') ?? 'cloud.qrgenerator.app';
    const purchase = await getPurchase(packageName, productId, purchaseToken);
    if (!purchase) return json({ error: 'Google Play does not recognise this purchase.' }, 400);

    if (purchase.purchaseState === 2) return json({ status: 'pending' });
    if (purchase.purchaseState !== 0) return json({ error: 'This purchase was cancelled or refunded.' }, 400);

    // The app sets the QR Gen account ID on every purchase; refuse tokens bought for someone else.
    if (purchase.obfuscatedExternalAccountId !== user.id) {
      return json({ error: 'This purchase belongs to a different QR Gen account.' }, 403);
    }

    const { data: proUntil, error } = await adminClient().rpc('apply_play_purchase', {
      p_user_id: user.id,
      p_purchase_token: purchaseToken,
      p_order_id: purchase.orderId ?? null,
      p_product_id: productId,
      p_period: product.period,
      p_amount: product.amount,
    });
    if (error) throw error;

    return json({ status: 'active', plan: 'pro', plan_expires_at: proUntil, test: purchase.purchaseType === 0 });
  } catch (err) {
    console.error(err);
    return json({ error: 'Payment received but Pro could not be switched on yet. Reopen the app in a few minutes.' }, 500);
  }
});
