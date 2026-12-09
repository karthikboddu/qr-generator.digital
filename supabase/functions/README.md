# Razorpay payments (Pro plan)

Three Supabase Edge Functions take payments for Pro:

| Function | Called by | What it does |
|---|---|---|
| `razorpay-order` | Pricing page | Creates a Razorpay order for monthly or yearly Pro |
| `razorpay-verify` | Pricing page, after Checkout | Checks the payment signature and switches the user to Pro |
| `razorpay-webhook` | Razorpay | Backup: activates Pro even if the customer closed the tab |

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

## Troubleshooting

**"blocked by CORS policy … preflight … does not have HTTP ok status"** means
Supabase couldn't run the function. Either it isn't deployed under exactly that
name, or it crashed on start. Open Edge Functions → the function → Logs (or
Invocations) to see which. The function itself always answers the browser's
preflight with 200.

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
