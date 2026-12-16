# Eversend Uganda Payment Aggregator Integration

Backend PHP 8.1 gateway layer connecting **https://globalpath.net/portal/** (and `/globalpathbilling0/`) to **Eversend (`https://api.eversend.co/v1`)** for **MTN MoMo** and **Airtel Money** in `UGX`.

## Deployed Paths on HostGator
- Private config (outside `public_html`): `/home2/globaath/private/eversend_config.php`
- API endpoints under `/home2/globaath/public_html/globalpathbilling0/`:
  - `lib/catalog.php` — Server-side SKU pricing (`12`, `24`, `30`, `bronze`, `silver`, `gold`, `platinum`) & Ugandan phone normalizer (`077/078/076/079` MTN, `070/075/074` Airtel)
  - `lib/EversendClient.php` — `GET /auth/token`, `POST /collections/otp`, `POST /collections/momo`, `GET /transactions/{id}`, and `X-Eversend-Signature` (`HMAC-SHA512`) verifier
  - `lib/BillingStore.php` — Atomic `eversend_transactions` table + idempotent voucher issuance (`vochure` -> `billing`) and monthly recording (`subscription`)
  - `api/initiate.php`, `api/otp.php`, `api/status.php`, `api/webhook.php`

## Going Live with Eversend Credentials
1. Log into the **Eversend Dashboard** -> **Settings > Developers**.
2. Set your **Webhook URL** to:
   `https://globalpath.net/globalpathbilling0/api/webhook.php`
3. Edit `/home2/globaath/private/eversend_config.php` on HostGator and fill in:
   - `client_id`
   - `client_secret`
   - `webhook_secret`
4. Keep `'otp_mode' => 'auto'` (default):
   - Direct MoMo push triggers immediately once Eversend whitelists your business account.
   - If Eversend requires phone OTP verification, the backend automatically dispatches `POST /v1/collections/otp` and `/portal/` displays the verification input + SMS/WhatsApp resend controls.
