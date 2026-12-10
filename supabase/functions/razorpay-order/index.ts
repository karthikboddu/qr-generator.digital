// Creates a Razorpay order for Pro (monthly or yearly) for the signed-in user.
// Self-contained: paste this whole file into the Supabase Dashboard editor, or deploy with the CLI.

import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

/**
 * Pro prices in paise. Keep in sync with PRO_PRICING in src/lib/plans.js.
 * Override without a code change by setting PRO_PRICE_MONTHLY / PRO_PRICE_YEARLY
 * (in paise) as Edge Function secrets.
 */
export const PRICES: Record<string, number> = {
  monthly: Number(Deno.env.get('PRO_PRICE_MONTHLY') ?? 49900),
  yearly: Number(Deno.env.get('PRO_PRICE_YEARLY') ?? 499900),
};

export function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

export function env(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing secret ${name}`);
  return value;
}

/** Service-role client: bypasses RLS, server only. */
export function adminClient() {
  return createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), {
    auth: { persistSession: false },
  });
}

/** The signed-in user from the request's Authorization header, or null. */
export async function requestUser(req: Request) {
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!token) return null;
  const { data, error } = await adminClient().auth.getUser(token);
  return error ? null : data.user;
}

export async function hmacHex(secret: string, message: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Constant-time comparison for signatures. */
export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// ---------------------------------------------------------------------------

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  try {
    const user = await requestUser(req);
    if (!user) return json({ error: 'Please sign in to upgrade.' }, 401);

    const { period } = await req.json().catch(() => ({}));
    const amount = PRICES[period];
    if (!amount) return json({ error: 'Choose monthly or yearly.' }, 400);

    const keyId = env('RAZORPAY_KEY_ID');
    const auth = btoa(`${keyId}:${env('RAZORPAY_KEY_SECRET')}`);
    const res = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount,
        currency: 'INR',
        receipt: `pro_${period}_${Date.now()}`.slice(0, 40),
        notes: { user_id: user.id, period, product: 'QR Gen Pro' },
      }),
    });
    const order = await res.json();
    if (!res.ok) {
      // Key ID is public; it shows which key (test/live, old/new) the function is using.
      console.error('Razorpay order failed', { status: res.status, key_id: keyId, error: order?.error });
      return json({ error: 'Could not start the payment. Please try again.' }, 502);
    }

    const { error } = await adminClient().from('payments').insert({
      user_id: user.id,
      razorpay_order_id: order.id,
      period,
      amount,
      currency: 'INR',
    });
    if (error) throw error;

    return json({
      key_id: keyId,
      order_id: order.id,
      amount,
      currency: 'INR',
      period,
      email: user.email,
    });
  } catch (err) {
    console.error(err);
    return json({ error: 'Could not start the payment. Please try again.' }, 500);
  }
});
