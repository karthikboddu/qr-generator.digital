/*
  # Secure dynamic QR lookups

  Before: a public SELECT policy let anyone (signed in or not) read every
  active dynamic QR row, including `access_password` and `destination_url`,
  so password protection could be bypassed from the browser's dev tools.

  After:
    1. No public SELECT on dynamic_qrs. Owners still read their own rows
       through "Users can manage their own dynamic QRs".
    2. `get_dynamic_qr_for_scan(short_id)` returns only what the scan page
       needs. For password-protected codes it omits the destination.
    3. `unlock_dynamic_qr(short_id, password)` checks the password on the
       server and returns the destination only when it matches.
    4. Passwords are stored as bcrypt hashes (pgcrypto), hashed by trigger,
       and existing plain-text passwords are hashed once here.
*/

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

-- 1. Remove public read access -------------------------------------------
DROP POLICY IF EXISTS "Anyone can read active dynamic QRs for redirect" ON public.dynamic_qrs;

-- 2. Hash passwords --------------------------------------------------------
CREATE OR REPLACE FUNCTION public.hash_dynamic_qr_password()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, extensions
AS $$
BEGIN
  IF NEW.access_password IS NOT NULL
     AND NEW.access_password <> ''
     AND NEW.access_password !~ '^\$2[aby]\$' THEN
    NEW.access_password := extensions.crypt(NEW.access_password, extensions.gen_salt('bf'));
  END IF;
  IF NEW.access_password = '' THEN
    NEW.access_password := NULL;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_hash_dynamic_qr_password ON public.dynamic_qrs;
CREATE TRIGGER trg_hash_dynamic_qr_password
  BEFORE INSERT OR UPDATE OF access_password ON public.dynamic_qrs
  FOR EACH ROW EXECUTE FUNCTION public.hash_dynamic_qr_password();

-- Hash any passwords already stored in plain text (the trigger does the work).
UPDATE public.dynamic_qrs
SET access_password = access_password
WHERE access_password IS NOT NULL AND access_password !~ '^\$2[aby]\$';

-- 3. Public lookup for the scan page ----------------------------------------
CREATE OR REPLACE FUNCTION public.get_dynamic_qr_for_scan(p_short_id TEXT)
RETURNS JSONB
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'id', q.id,
    'short_id', q.short_id,
    'title', q.title,
    'is_active', q.is_active,
    'expires_at', q.expires_at,
    'qr_type', q.qr_type,
    'has_password', q.access_password IS NOT NULL,
    'lead_capture_enabled', COALESCE(q.lead_capture_enabled, false),
    'lead_capture_fields', COALESCE(q.lead_capture_fields, '[]'::jsonb),
    'lead_capture_title', q.lead_capture_title,
    'lead_capture_message', q.lead_capture_message,
    -- Destination and routing rules are withheld until a password is verified.
    'destination_url', CASE WHEN q.access_password IS NULL AND q.is_active THEN q.destination_url END,
    'redirect_rules', CASE WHEN q.access_password IS NULL AND q.is_active THEN q.redirect_rules END
  )
  FROM public.dynamic_qrs q
  WHERE q.short_id = p_short_id
  LIMIT 1;
$$;

-- 4. Server-side password check --------------------------------------------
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
     OR q.access_password IS NULL
     OR extensions.crypt(COALESCE(p_password, ''), q.access_password) <> q.access_password THEN
    PERFORM pg_sleep(0.4); -- slow down guessing
    RETURN NULL;
  END IF;

  RETURN jsonb_build_object('destination_url', q.destination_url, 'redirect_rules', q.redirect_rules);
END;
$$;

REVOKE ALL ON FUNCTION public.get_dynamic_qr_for_scan(TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.unlock_dynamic_qr(TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_dynamic_qr_for_scan(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.unlock_dynamic_qr(TEXT, TEXT) TO anon, authenticated;

-- 5. Columns the app writes to qr_codes ------------------------------------
-- The app saves content_data, customization_options and image_url, which no
-- earlier migration creates. No-ops if they were already added by hand.
ALTER TABLE public.qr_codes
  ADD COLUMN IF NOT EXISTS content_data TEXT,
  ADD COLUMN IF NOT EXISTS customization_options JSONB,
  ADD COLUMN IF NOT EXISTS image_url TEXT;

-- The original schema made `content` NOT NULL, but the app writes
-- `content_data` instead, so inserts fail. Relax it and backfill.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
             WHERE table_schema = 'public' AND table_name = 'qr_codes' AND column_name = 'content') THEN
    EXECUTE 'ALTER TABLE public.qr_codes ALTER COLUMN content DROP NOT NULL';
    EXECUTE 'UPDATE public.qr_codes SET content_data = content WHERE content_data IS NULL AND content IS NOT NULL';
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns
             WHERE table_schema = 'public' AND table_name = 'qr_codes' AND column_name = 'customization') THEN
    EXECUTE 'UPDATE public.qr_codes SET customization_options = customization WHERE customization_options IS NULL AND customization IS NOT NULL';
  END IF;
END $$;
