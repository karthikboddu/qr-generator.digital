// Called by the browser after Razorpay Checkout succeeds. Checks the payment
// signature and switches the user to Pro straight away.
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
    if (!user) return json({ error: 'Please sign in.' }, 401);

    const body = await req.json().catch(() => ({}));
    const orderId = String(body.razorpay_order_id ?? '');
    const paymentId = String(body.razorpay_payment_id ?? '');
    const signature = String(body.razorpay_signature ?? '');
    if (!orderId || !paymentId || !signature) return json({ error: 'Missing payment details.' }, 400);

    const expected = await hmacHex(env('RAZORPAY_KEY_SECRET'), `${orderId}|${paymentId}`);
    if (!safeEqual(expected, signature)) return json({ error: 'Payment could not be verified.' }, 400);

    const db = adminClient();
    const { data: payment } = await db
      .from('payments')
      .select('user_id')
      .eq('razorpay_order_id', orderId)
      .single();
    if (!payment || payment.user_id !== user.id) return json({ error: 'Payment not found.' }, 404);

    const { data: proUntil, error } = await db.rpc('apply_pro_payment', {
      p_order_id: orderId,
      p_payment_id: paymentId,
    });
    if (error) throw error;

    return json({ plan: 'pro', plan_expires_at: proUntil });
  } catch (err) {
    console.error(err);
    return json({ error: 'Payment received but Pro could not be activated yet. It will update within a few minutes.' }, 500);
  }
});
