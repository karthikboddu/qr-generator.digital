// Razorpay webhook (events: order.paid, payment.captured, payment.failed).
// Activates Pro even if the customer closed the tab before the browser could
// confirm. Deploy with --no-verify-jwt: Razorpay signs requests itself.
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
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const raw = await req.text();
  const signature = req.headers.get('X-Razorpay-Signature') ?? '';
  const expected = await hmacHex(env('RAZORPAY_WEBHOOK_SECRET'), raw);
  if (!safeEqual(expected, signature)) return json({ error: 'Invalid signature' }, 401);

  const event = JSON.parse(raw);
  const payment = event?.payload?.payment?.entity;
  const orderId: string | undefined = payment?.order_id ?? event?.payload?.order?.entity?.id;
  if (!orderId) return json({ ok: true, ignored: event?.event });

  const db = adminClient();
  const { data: row } = await db.from('payments').select('amount, status').eq('razorpay_order_id', orderId).maybeSingle();
  if (!row) return json({ ok: true, ignored: 'unknown order' });

  if (event.event === 'payment.failed') {
    if (row.status === 'created') {
      await db.from('payments').update({ status: 'failed', razorpay_payment_id: payment?.id }).eq('razorpay_order_id', orderId);
    }
    return json({ ok: true });
  }

  if (event.event === 'order.paid' || event.event === 'payment.captured') {
    const paid = event?.payload?.order?.entity?.amount_paid ?? payment?.amount ?? 0;
    if (paid < row.amount) return json({ ok: true, ignored: 'partial payment' });
    const { error } = await db.rpc('apply_pro_payment', { p_order_id: orderId, p_payment_id: payment?.id ?? null });
    if (error) {
      console.error(error);
      return json({ error: 'retry' }, 500); // Razorpay retries failed webhooks
    }
  }

  return json({ ok: true });
});
