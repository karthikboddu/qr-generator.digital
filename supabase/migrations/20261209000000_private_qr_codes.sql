/*
  # Make saved QR codes private

  Until now a "QR codes are publicly viewable" policy (USING true) let anyone
  read every saved QR code from every user. This migration:

  1. Drops every SELECT policy on qr_codes that allows everyone (whatever its name).
  2. Lets owners read their own codes.
  3. Adds open_shared_qr(), which returns ONE code by its share id
     (short_id, or the full id for old links) and records the scan.
     Share links (/qr/<id>) keep working; listing all codes no longer does.
*/

-- 1. Remove "everyone can read" policies ---------------------------------------
DO $$
DECLARE pol record;
BEGIN
  FOR pol IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'qr_codes'
      AND cmd IN ('SELECT', 'ALL')
      AND (qual IS NULL OR btrim(qual) IN ('true', '(true)'))
  LOOP
    EXECUTE format('DROP POLICY %I ON public.qr_codes', pol.policyname);
  END LOOP;
END $$;

ALTER TABLE public.qr_codes ENABLE ROW LEVEL SECURITY;

-- 2. Owners read their own codes ----------------------------------------------
DROP POLICY IF EXISTS "Owners can read their QR codes" ON public.qr_codes;
CREATE POLICY "Owners can read their QR codes"
  ON public.qr_codes FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- 3. Share-link lookup ----------------------------------------------------------
CREATE OR REPLACE FUNCTION public.open_shared_qr(p_share_id text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  q public.qr_codes%ROWTYPE;
  scans bigint;
BEGIN
  IF p_share_id IS NULL OR length(p_share_id) > 64 THEN
    RETURN NULL;
  END IF;

  SELECT * INTO q FROM public.qr_codes WHERE short_id = p_share_id LIMIT 1;
  IF NOT FOUND AND p_share_id ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN
    SELECT * INTO q FROM public.qr_codes WHERE id = p_share_id::uuid;
  END IF;
  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  INSERT INTO public.qr_scans (qr_code_id) VALUES (q.id);
  SELECT count(*) INTO scans FROM public.qr_scans WHERE qr_code_id = q.id;

  RETURN jsonb_build_object(
    'id', q.id,
    'short_id', q.short_id,
    'content_type', q.content_type,
    'content_data', q.content_data,
    'customization_options', q.customization_options,
    'image_url', q.image_url,
    'created_at', q.created_at,
    'scans', scans
  );
END;
$$;

REVOKE ALL ON FUNCTION public.open_shared_qr(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.open_shared_qr(text) TO anon, authenticated;
