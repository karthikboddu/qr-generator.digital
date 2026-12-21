/*
  # Let users delete their account

  Deleting a row in auth.users (done by the delete-account Edge Function) must
  remove or detach everything that points to it. Most tables already use
  ON DELETE CASCADE. Two did not, which would make the delete fail:

  - ai_qr_codes.user_id      -> CASCADE (the user's own generated codes)
  - contact_submissions.user_id -> SET NULL (keep the message, forget the account link)
*/

ALTER TABLE public.ai_qr_codes DROP CONSTRAINT IF EXISTS ai_qr_codes_user_id_fkey;
ALTER TABLE public.ai_qr_codes
  ADD CONSTRAINT ai_qr_codes_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE public.contact_submissions DROP CONSTRAINT IF EXISTS contact_submissions_user_id_fkey;
ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_submissions_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL;
