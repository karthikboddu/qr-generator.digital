/*
  # User plans: Free and Pro

  Every user gets a plan on their profile. Existing users become Free.
  Limits are enforced in the database, so they can't be bypassed from the
  browser.

  Free plan
    - 5 dynamic QR codes (wedding RSVP codes count towards this)
    - Scan count per code ("basic analytics")
    - Wedding RSVP guest forms
  Pro plan (adds)
    - Unlimited dynamic QR codes
    - Full scan analytics (scan events, devices, CSV export)
    - Password protection, lead capture, device and country routing

  Existing users (applied from this migration on)
    - Free users with more than 5 dynamic codes keep their 5 OLDEST codes
      working; newer ones show an "upgrade to reactivate" page when scanned.
      Nothing is deleted: upgrading to Pro reactivates them immediately.
    - On Free, device/country routing and lead capture (except wedding RSVP)
      stop being applied at scan time. Password protection is still enforced,
      so protected destinations never become public.

  Upgrading a user (until payments are connected), in the SQL Editor:
    UPDATE public.profiles SET plan = 'pro', plan_expires_at = now() + interval '1 month'
    WHERE id = (SELECT id FROM auth.users WHERE email = 'customer@example.com');
  plan_expires_at NULL = Pro with no end date.
*/

-- 1. Plan columns -----------------------------------------------------------
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS plan TEXT NOT NULL DEFAULT 'free',
  ADD COLUMN IF NOT EXISTS plan_expires_at TIMESTAMPTZ;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'profiles_plan_check') THEN
    ALTER TABLE public.profiles ADD CONSTRAINT profiles_plan_check CHECK (plan IN ('free', 'pro'));
  END IF;
END $$;

-- Users may edit their own name, but never their plan.
REVOKE UPDATE ON public.profiles FROM anon, authenticated;
GRANT UPDATE (name) ON public.profiles TO authenticated;

-- Profiles for any users created before the profile trigger existed.
INSERT INTO public.profiles (id, name)
SELECT u.id, COALESCE(u.raw_user_meta_data->>'name', u.raw_user_meta_data->>'full_name', split_part(u.email, '@', 1))
FROM auth.users u
ON CONFLICT (id) DO NOTHING;

-- 2. Helpers -------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_pro(p_user UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = p_user
      AND plan = 'pro'
      AND (plan_expires_at IS NULL OR plan_expires_at > now())
  );
$$;

CREATE OR REPLACE FUNCTION public.free_dynamic_qr_limit()
RETURNS INTEGER
LANGUAGE sql
IMMUTABLE
AS $$ SELECT 5 $$;

-- True when this code is within its owner's plan: Pro, or one of a Free
-- user's oldest 5 dynamic codes.
CREATE OR REPLACE FUNCTION public.dynamic_qr_within_plan(p_qr public.dynamic_qrs)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.is_pro(p_qr.user_id)
      OR (
        SELECT count(*) FROM public.dynamic_qrs d
        WHERE d.user_id = p_qr.user_id
          AND (d.created_at, d.id) < (p_qr.created_at, p_qr.id)
      ) < public.free_dynamic_qr_limit();
$$;

GRANT EXECUTE ON FUNCTION public.is_pro(UUID) TO authenticated;

-- 3. Enforce limits on create and edit ---------------------------------------
CREATE OR REPLACE FUNCTION public.enforce_dynamic_qr_plan()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  used INTEGER;
BEGIN
  IF public.is_pro(NEW.user_id) THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    SELECT count(*) INTO used FROM public.dynamic_qrs WHERE user_id = NEW.user_id;
    IF used >= public.free_dynamic_qr_limit() THEN
      RAISE EXCEPTION 'PLAN_LIMIT: The Free plan includes % dynamic QR codes. Upgrade to Pro for unlimited codes.',
        public.free_dynamic_qr_limit() USING ERRCODE = 'P0001';
    END IF;
  END IF;

  -- Pro features. On UPDATE only a change is blocked, so existing codes stay editable.
  IF NEW.access_password IS NOT NULL
     AND (TG_OP = 'INSERT' OR NEW.access_password IS DISTINCT FROM OLD.access_password) THEN
    RAISE EXCEPTION 'PLAN_FEATURE: Password protection is a Pro feature.' USING ERRCODE = 'P0001';
  END IF;

  IF COALESCE(NEW.lead_capture_enabled, false)
     AND NEW.qr_type IS DISTINCT FROM 'wedding-rsvp'
     AND (TG_OP = 'INSERT' OR NOT COALESCE(OLD.lead_capture_enabled, false)) THEN
    RAISE EXCEPTION 'PLAN_FEATURE: Lead capture forms are a Pro feature.' USING ERRCODE = 'P0001';
  END IF;

  IF NEW.redirect_rules IS NOT NULL AND NEW.redirect_rules <> '{}'::jsonb
     AND (TG_OP = 'INSERT' OR NEW.redirect_rules IS DISTINCT FROM OLD.redirect_rules) THEN
    RAISE EXCEPTION 'PLAN_FEATURE: Device and country routing are Pro features.' USING ERRCODE = 'P0001';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_dynamic_qr_plan ON public.dynamic_qrs;
CREATE TRIGGER trg_enforce_dynamic_qr_plan
  BEFORE INSERT OR UPDATE ON public.dynamic_qrs
  FOR EACH ROW EXECUTE FUNCTION public.enforce_dynamic_qr_plan();

-- 4. Full scan analytics are Pro -------------------------------------------
-- Free users still see each code's scan_count on the dynamic_qrs row.
DROP POLICY IF EXISTS "Users can read scans for their QRs" ON public.qr_scan_events;
CREATE POLICY "Pro users can read scans for their QRs"
  ON public.qr_scan_events FOR SELECT
  USING (
    public.is_pro(auth.uid())
    AND EXISTS (SELECT 1 FROM public.dynamic_qrs WHERE id = dynamic_qr_id AND user_id = auth.uid())
  );

-- 5. Scan page: apply the owner's plan --------------------------------------
CREATE OR REPLACE FUNCTION public.get_dynamic_qr_for_scan(p_short_id TEXT)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  q public.dynamic_qrs%ROWTYPE;
  pro BOOLEAN;
  within BOOLEAN;
  lead BOOLEAN;
BEGIN
  SELECT * INTO q FROM public.dynamic_qrs WHERE short_id = p_short_id LIMIT 1;
  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  pro := public.is_pro(q.user_id);
  within := public.dynamic_qr_within_plan(q);
  lead := COALESCE(q.lead_capture_enabled, false) AND (pro OR q.qr_type = 'wedding-rsvp');

  RETURN jsonb_build_object(
    'id', q.id,
    'short_id', q.short_id,
    'title', q.title,
    'is_active', q.is_active,
    'expires_at', q.expires_at,
    'qr_type', q.qr_type,
    'over_plan_limit', NOT within,
    'has_password', q.access_password IS NOT NULL,
    'lead_capture_enabled', lead,
    'lead_capture_fields', CASE WHEN lead THEN COALESCE(q.lead_capture_fields, '[]'::jsonb) ELSE '[]'::jsonb END,
    'lead_capture_title', q.lead_capture_title,
    'lead_capture_message', q.lead_capture_message,
    -- Withheld when locked, paused or over the plan limit.
    'destination_url', CASE WHEN q.access_password IS NULL AND q.is_active AND within THEN q.destination_url END,
    'redirect_rules', CASE WHEN q.access_password IS NULL AND q.is_active AND within AND pro THEN q.redirect_rules END
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.unlock_dynamic_qr(p_short_id TEXT, p_password TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  q public.dynamic_qrs%ROWTYPE;
BEGIN
  SELECT * INTO q FROM public.dynamic_qrs WHERE short_id = p_short_id LIMIT 1;

  IF NOT FOUND
     OR NOT q.is_active
     OR (q.expires_at IS NOT NULL AND q.expires_at < now())
     OR NOT public.dynamic_qr_within_plan(q)
     OR q.access_password IS NULL
     OR extensions.crypt(COALESCE(p_password, ''), q.access_password) <> q.access_password THEN
    PERFORM pg_sleep(0.4);
    RETURN NULL;
  END IF;

  RETURN jsonb_build_object(
    'destination_url', q.destination_url,
    'redirect_rules', CASE WHEN public.is_pro(q.user_id) THEN q.redirect_rules END
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_dynamic_qr_for_scan(TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.unlock_dynamic_qr(TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_dynamic_qr_for_scan(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.unlock_dynamic_qr(TEXT, TEXT) TO anon, authenticated;

-- 6. Who is affected? Run this on its own to see existing Free users over the limit:
--   SELECT p.id, u.email, count(d.*) AS dynamic_codes
--   FROM public.profiles p JOIN auth.users u ON u.id = p.id
--   JOIN public.dynamic_qrs d ON d.user_id = p.id
--   WHERE NOT public.is_pro(p.id)
--   GROUP BY p.id, u.email HAVING count(d.*) > 5;
