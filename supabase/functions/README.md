# Payments (Pro plan)

These Supabase Edge Functions take payments for Pro:

| Function | Called by | What it does |
|---|---|---|
| `razorpay-order` | Pricing page | Creates a Razorpay order for monthly or yearly Pro |
| `razorpay-verify` | Pricing page, after Checkout | Checks the payment signature and switches the user to Pro |
| `razorpay-webhook` | Razorpay | Backup: activates Pro even if the customer closed the tab |
| `play-verify` | Android app, after a Google Play purchase | Checks the purchase with Google and switches the user to Pro |
| `delete-account` | /delete-account page and the app's Account screen | Permanently deletes the signed-in user and their data |

Each function is one self-contained `index.ts`, so you can deploy it with the CLI
or paste it into the Supabase Dashboard editor.

Prices live in two places that must match:
`PRO_PRICING` in `src/lib/plans.js` (what the site shows) and `PRICES` in
`razorpay-order/index.ts` (what is charged, in paise). You can also override the
charged amount with the `PRO_PRICE_MONTHLY` / `PRO_PRICE_YEARLY` secrets.

## One-time setup

1. **Database.** In the Supabase SQL Editor, run these migrations in order
   (skip any you already ran):
   - `20261208000000_secure_dynamic_qr_lookup.sql`
   - `20261208010000_user_plans_and_limits.sql`
   - `20261209000000_private_qr_codes.sql`
   - `20261209010000_razorpay_payments.sql`

2. **Razorpay keys.** In the Razorpay Dashboard, go to Account & Settings → API Keys and
   generate a key pair. Start in **Test mode**.

3. **Secrets.** Using the Supabase CLI, run these from the project folder:
   ```sh
   supabase login
   supabase link --project-ref <your-project-ref>
   supabase secrets set RAZORPAY_KEY_ID=rzp_test_xxx RAZORPAY_KEY_SECRET=xxx RAZORPAY_WEBHOOK_SECRET=<choose a long random string>
   ```
   `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided automatically.

4. **Deploy the functions.** The names must be exactly `razorpay-order`,
   `razorpay-verify` and `razorpay-webhook`.

   *Without the CLI:* in the Supabase Dashboard, go to Edge Functions → Deploy a new function →
   Via Editor. Name it, replace the sample code with the whole `index.ts` for that
   function, and deploy. Then add the three Razorpay values under Edge Functions → Secrets.
   For `razorpay-webhook` only, open its Details and turn **off** "Enforce JWT
   verification" (Razorpay can't send a Supabase login token).

   *With the CLI:*
   ```sh
   supabase functions deploy razorpay-order
   supabase functions deploy razorpay-verify
   supabase functions deploy razorpay-webhook --no-verify-jwt
   ```

5. **Webhook.** In the Razorpay Dashboard, go to Webhooks → Add New Webhook:
   - URL: `https://<your-project-ref>.supabase.co/functions/v1/razorpay-webhook`
   - Secret: the same value as `RAZORPAY_WEBHOOK_SECRET`
   - Events: `order.paid`, `payment.captured`, `payment.failed`

6. **Test.** Sign in on the site, open /pricing and click Upgrade to Pro. Pay with
   Razorpay's test UPI ID `success@razorpay` or a test card. Your dashboard should
   show Pro straight away.

7. **Go live.** Complete Razorpay KYC, switch to Live mode, generate live keys, run
   `supabase secrets set` again with the live keys, and add the webhook again in Live mode.

## Google Play passes (Android app)

The Android app sells the same 1-month and 1-year passes through Google Play.
`play-verify` checks each purchase with Google and extends Pro with the same rules
as Razorpay (time is added after the current end date). Rows appear in
`public.payments` with `provider = 'google_play'`.

1. **Database.** Run `20261221000000_google_play_payments.sql` in the SQL Editor.
2. **Play products.** In Play Console → QR Gen: QR Scanner & Maker → Monetise with Play →
   Products → In-app products, create two **one-time** products (Play only allows this
   after a build has been uploaded to a testing track):
   - `pro_month_pass`, ₹499, "1 month of QR Gen Pro"
   - `pro_year_pass`, ₹4,999, "1 year of QR Gen Pro"
3. **Service account.** In Google Cloud Console (any project), create a service account
   and a JSON key for it. In Play Console → Users and permissions → Invite new users,
   add the service account's email with the app's **View financial data** and
   **Manage orders and subscriptions** permissions.
4. **Secret.** Add the whole JSON key as one secret:
   ```sh
   supabase secrets set GOOGLE_PLAY_SERVICE_ACCOUNT_JSON="$(cat play-service-account.json)"
   ```
   Don't commit that file.
5. **Deploy.** `supabase functions deploy play-verify` (keep JWT verification on), or
   paste `play-verify/index.ts` into the Dashboard editor.
6. **Test.** Add your Gmail under Play Console → Settings → License testing, install the
   app from the internal testing link, and buy a pass: test purchases are free and
   switch on Pro like a real one.

## Account deletion (required by Google Play)

1. Run `20261221010000_account_deletion.sql` in the SQL Editor. Without it, deleting
   a user who has AI QR codes or sent a contact message fails.
2. Deploy `delete-account` (keep JWT verification on):
   `supabase functions deploy delete-account`, or paste `delete-account/index.ts`
   into the Dashboard editor.
3. Test with a throwaway account on /delete-account.

In Play Console's Data safety form, the account deletion URL is
`https://qr-generator.cloud/delete-account`.

## Troubleshooting

**"blocked by CORS policy … preflight … does not have HTTP ok status"** means
Supabase couldn't run the function. Either it isn't deployed under exactly that
name, or it crashed on start. Open Edge Functions → the function → Logs (or
Invocations) to see which. The function itself always answers the browser's
preflight with 200.

**App says "Google Play does not recognise this purchase"** usually means the service
account isn't added in Play Console yet, or was added less than a day ago (Google can
take up to 24 hours to apply new access).

**"Could not start the payment"** usually means a Razorpay secret is missing or
wrong. The function's Logs show `Missing secret …` or Razorpay's error message.

## Useful SQL

```sql
-- Recent payments
SELECT p.created_at, u.email, p.period, p.amount / 100 AS rupees, p.status, p.pro_until
FROM public.payments p JOIN auth.users u ON u.id = p.user_id
ORDER BY p.created_at DESC LIMIT 50;

-- Give someone Pro by hand (e.g. a refund or a gift)
UPDATE public.profiles SET plan = 'pro', plan_expires_at = now() + interval '1 month'
WHERE id = (SELECT id FROM auth.users WHERE email = 'customer@example.com');
```

Pro does not auto-renew. When `plan_expires_at` passes, the user is treated as Free
automatically, with no job to run. Nothing is deleted, and paying again restores Pro.
