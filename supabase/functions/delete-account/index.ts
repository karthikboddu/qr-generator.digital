// Permanently deletes the signed-in user's account and everything linked to it
// (profile, saved and dynamic QR codes, scan analytics, payment rows) through
// ON DELETE CASCADE. Called by the website's /delete-account page and the Android app.
// Self-contained: paste this whole file into the Supabase Dashboard editor, or deploy with the CLI.

import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  try {
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
      auth: { persistSession: false },
    });

    const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
    const { data: auth, error: authError } = token ? await admin.auth.getUser(token) : { data: null, error: true };
    const user = auth?.user;
    if (authError || !user) return json({ error: 'Please sign in again, then try once more.' }, 401);

    // Guard against accidental calls: the client must send the exact confirmation.
    const body = await req.json().catch(() => ({}));
    if (body?.confirm !== 'DELETE') return json({ error: 'Type DELETE to confirm.' }, 400);

    // Files the user uploaded for AI QR codes live in storage; remove their folder if any.
    const { data: files } = await admin.storage.from('ai_qr_codes').list(user.id, { limit: 1000 });
    if (files?.length) {
      await admin.storage.from('ai_qr_codes').remove(files.map((f) => `${user.id}/${f.name}`));
    }

    const { error } = await admin.auth.admin.deleteUser(user.id);
    if (error) throw error;

    console.log(`Deleted account ${user.id}`);
    return json({ deleted: true });
  } catch (err) {
    console.error(err);
    return json({ error: 'Your account could not be deleted right now. Please try again or email us.' }, 500);
  }
});
