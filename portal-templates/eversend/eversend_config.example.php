<?php
declare(strict_types=1);

/**
 * Eversend API & Webhook configuration for Globalpath Telecom.
 *
 * Deployment path on HostGator (kept OUTSIDE public_html):
 *   /home2/globaath/private/eversend_config.php
 *
 * Fill in your keys from Eversend Dashboard -> Settings -> Developers:
 *   https://api.eversend.co/v1
 */
return [
    'base_url' => 'https://api.eversend.co/v1',
    'client_id' => '',
    'client_secret' => '',
    'webhook_secret' => '',

    // 'auto' = try direct Mobile Money prompt first; automatically trigger
    //         /v1/collections/otp if Eversend requests phone OTP verification.
    // true   = always request Eversend OTP before /v1/collections/momo.
    // false  = direct Mobile Money collection only (account whitelisted).
    'otp_mode' => 'auto',

    // Fallback customer email when payer leaves optional email blank
    'default_customer_email' => 'billing@globalpath.net',
];
