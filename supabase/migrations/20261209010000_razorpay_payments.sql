/*
  # Razorpay payments for Pro

  - payments: one row per Razorpay order. Users can read their own rows;
    only the Edge Functions (service role) write them.
  - apply_pro_payment(): marks an order paid and extends the user's Pro plan.
    Safe to call twice for the same order (the browser and the webhook both
    call it); the second call changes nothing.

  Pro is extended from the later of now and the current end date, so paying
  early adds time instead of losing it. Users given Pro with no end date
  (plan_expires_at NULL) keep it that way.
*/

CREATE TABLE IF NOT EXISTS public.payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  provider text NOT NULL DEFAULT 'razorpay',
  razorpay_order_id text NOT NULL UNIQUE,
  razorpay_payment_id text,
  period text NOT NULL CHECK (period IN ('monthly', 'yearly')),
  amount integer NOT NULL CHECK (amount > 0),          -- in paise
  currency text NOT NULL DEFAULT 'INR',
  status text NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'paid', 'failed')),
  pro_until timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  paid_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_payments_user_id ON public.payments(user_id, created_at DESC);

ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read their payments" ON public.payments;
CREATE POLICY "Users can read their payments"
  ON public.payments FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

REVOKE ALL ON public.payments FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.payments FROM authenticated;
GRANT SELECT ON public.payments TO authenticated;

CREATE OR REPLACE FUNCTION public.apply_pro_payment(p_order_id text, p_payment_id text)
RETURNS timestamptz
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  pay public.payments%ROWTYPE;
  prof public.profiles%ROWTYPE;
  base timestamptz;
  new_until timestamptz;
BEGIN
  SELECT * INTO pay FROM public.payments WHERE razorpay_order_id = p_order_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Unknown order %', p_order_id;
  END IF;

  IF pay.status = 'paid' THEN
    RETURN pay.pro_until;                       -- already applied
  END IF;

  INSERT INTO public.profiles (id) VALUES (pay.user_id) ON CONFLICT (id) DO NOTHING;
  SELECT * INTO prof FROM public.profiles WHERE id = pay.user_id FOR UPDATE;

  IF prof.plan = 'pro' AND prof.plan_expires_at IS NULL THEN
    new_until := NULL;                          -- Pro with no end date stays that way
  ELSE
    base := CASE WHEN prof.plan = 'pro' THEN greatest(now(), prof.plan_expires_at) ELSE now() END;
    new_until := base + CASE pay.period WHEN 'yearly' THEN interval '1 year' ELSE interval '1 month' END;
    UPDATE public.profiles SET plan = 'pro', plan_expires_at = new_until WHERE id = pay.user_id;
  END IF;

  UPDATE public.payments
    SET status = 'paid', razorpay_payment_id = p_payment_id, paid_at = now(), pro_until = new_until
    WHERE id = pay.id;

  RETURN new_until;
END;
$$;

REVOKE ALL ON FUNCTION public.apply_pro_payment(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.apply_pro_payment(text, text) TO service_role;
