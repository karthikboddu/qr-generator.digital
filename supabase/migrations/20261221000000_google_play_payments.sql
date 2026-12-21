/*
  # Google Play payments for Pro (Android app)

  The app sells the same 1-month and 1-year Pro passes as the website, as
  one-time (consumable) Google Play products. Each purchase becomes a row in
  public.payments with provider = 'google_play'.

  - razorpay_order_id becomes optional; Play rows use play_purchase_token instead.
  - apply_play_purchase(): records a verified Play purchase and extends Pro with
    the same rules as apply_pro_payment(). Safe to call twice for the same
    purchase token (the second call changes nothing).
  - Only the play-verify Edge Function (service role) can call it.
*/

ALTER TABLE public.payments ALTER COLUMN razorpay_order_id DROP NOT NULL;

ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS play_purchase_token text;
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS play_order_id text;
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS play_product_id text;

CREATE UNIQUE INDEX IF NOT EXISTS payments_play_purchase_token_key
  ON public.payments(play_purchase_token) WHERE play_purchase_token IS NOT NULL;

ALTER TABLE public.payments DROP CONSTRAINT IF EXISTS payments_provider_reference;
ALTER TABLE public.payments ADD CONSTRAINT payments_provider_reference CHECK (
  (provider = 'razorpay' AND razorpay_order_id IS NOT NULL)
  OR (provider = 'google_play' AND play_purchase_token IS NOT NULL)
);

CREATE OR REPLACE FUNCTION public.apply_play_purchase(
  p_user_id uuid,
  p_purchase_token text,
  p_order_id text,
  p_product_id text,
  p_period text,
  p_amount integer
)
RETURNS timestamptz
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  existing public.payments%ROWTYPE;
  prof public.profiles%ROWTYPE;
  base timestamptz;
  new_until timestamptz;
BEGIN
  IF p_period NOT IN ('monthly', 'yearly') THEN
    RAISE EXCEPTION 'Unknown period %', p_period;
  END IF;

  -- One purchase token can only ever be applied once, to one account.
  PERFORM pg_advisory_xact_lock(hashtext(p_purchase_token));
  SELECT * INTO existing FROM public.payments WHERE play_purchase_token = p_purchase_token;
  IF FOUND THEN
    IF existing.user_id <> p_user_id THEN
      RAISE EXCEPTION 'Purchase belongs to another account';
    END IF;
    RETURN existing.pro_until;                  -- already applied
  END IF;

  INSERT INTO public.profiles (id) VALUES (p_user_id) ON CONFLICT (id) DO NOTHING;
  SELECT * INTO prof FROM public.profiles WHERE id = p_user_id FOR UPDATE;

  IF prof.plan = 'pro' AND prof.plan_expires_at IS NULL THEN
    new_until := NULL;                          -- Pro with no end date stays that way
  ELSE
    base := CASE WHEN prof.plan = 'pro' THEN greatest(now(), prof.plan_expires_at) ELSE now() END;
    new_until := base + CASE p_period WHEN 'yearly' THEN interval '1 year' ELSE interval '1 month' END;
    UPDATE public.profiles SET plan = 'pro', plan_expires_at = new_until WHERE id = p_user_id;
  END IF;

  INSERT INTO public.payments (
    user_id, provider, play_purchase_token, play_order_id, play_product_id,
    period, amount, currency, status, pro_until, paid_at
  ) VALUES (
    p_user_id, 'google_play', p_purchase_token, p_order_id, p_product_id,
    p_period, p_amount, 'INR', 'paid', new_until, now()
  );

  RETURN new_until;
END;
$$;

REVOKE ALL ON FUNCTION public.apply_play_purchase(uuid, text, text, text, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.apply_play_purchase(uuid, text, text, text, text, integer) TO service_role;
