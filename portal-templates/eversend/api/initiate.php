<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, ['ok' => false, 'code' => 'METHOD_NOT_ALLOWED', 'error' => 'Use POST.']);
}

try {
    $config = loadEversendConfig();
    $client = new EversendClient($config);

    if (!$client->isConfigured()) {
        jsonResponse(503, [
            'ok' => false,
            'code' => 'NOT_CONFIGURED',
            'error' => 'Eversend API credentials have not been configured on the server yet.',
        ]);
    }

    $body = readJsonBody();
    $sku = (string)($body['sku'] ?? '');
    $pkg = BillingCatalog::resolvePackage($sku);
    if ($pkg === null) {
        jsonResponse(400, ['ok' => false, 'code' => 'INVALID_SKU', 'error' => 'Unknown package selected.']);
    }

    $phoneParsed = BillingCatalog::parseUgandaPhone((string)($body['phone'] ?? ''));
    if ($phoneParsed === null) {
        jsonResponse(400, [
            'ok' => false,
            'code' => 'INVALID_PHONE',
            'error' => 'Enter a valid Ugandan MTN or Airtel number (e.g. 0772 123 456).',
        ]);
    }

    $rawEmail = trim((string)($body['email'] ?? ''));
    $defaultEmail = (string)($config['default_customer_email'] ?? 'billing@globalpath.net');
    $customerEmail = filter_var($rawEmail, FILTER_VALIDATE_EMAIL) ? $rawEmail : $defaultEmail;

    $customerName = substr(trim((string)($body['customerName'] ?? '')), 0, 150);
    $accountRef = substr(trim((string)($body['accountRef'] ?? '')), 0, 110);
    $otpCodeType = strtolower(trim((string)($body['codeType'] ?? 'sms'))) === 'whatsapp' ? 'whatsapp' : 'sms';

    $db = loadBillingDb();
    $store = new BillingStore($db);

    if ($pkg['tab'] === 'vouchers' && !$store->hasVoucherStock((string)$pkg['uptime'])) {
        jsonResponse(409, [
            'ok' => false,
            'code' => 'OUT_OF_STOCK',
            'error' => 'Vouchers for this pass are temporarily sold out. Please call +256 393 248 554 or try another tier.',
        ]);
    }

    $txRef = 'GPE' . date('YmdHis') . strtoupper(bin2hex(random_bytes(3)));
    $store->createTransaction([
        'transaction_ref' => $txRef,
        'provider_tx_id' => null,
        'pin_id' => null,
        'tab' => $pkg['tab'],
        'sku' => $pkg['sku'],
        'package_label' => $pkg['label'],
        'uptime' => $pkg['uptime'],
        'amount_ugx' => $pkg['amount'],
        'msisdn' => $phoneParsed['msisdn'],
        'billing_phone' => $phoneParsed['billingPhone'],
        'customer_name' => $customerName,
        'customer_email' => $customerEmail,
        'account_ref' => $accountRef,
        'carrier' => $phoneParsed['carrier'],
        'status' => 'pending',
        'failure_reason' => null,
        'raw_response' => null,
    ]);

    $otpMode = $config['otp_mode'] ?? 'auto';
    if ($otpMode === true || $otpMode === 'always') {
        $otpRes = $client->sendCollectionOtp($phoneParsed['msisdn'], $otpCodeType);
        if (!$otpRes['ok']) {
            $store->markFailed($txRef, $otpRes['message'], $otpRes['raw']);
            eversendLog("OTP pre-check failed ref=$txRef msg=" . $otpRes['message']);
            jsonResponse(400, ['ok' => false, 'code' => 'OTP_FAILED', 'error' => $otpRes['message']]);
        }

        $store->updateAfterInitiation($txRef, 'otp_required', null, $otpRes['pinId'], null, $otpRes['raw']);
        $saved = $store->getByRef($txRef);
        jsonResponse(200, array_merge(formatPublicTxResponse($saved), [
            'codeType' => $otpCodeType,
            'message' => 'Enter the verification code sent to ' . $phoneParsed['billingPhone'] . '.',
        ]));
    }

    $collect = $client->initiateMomoCollection(
        $phoneParsed['msisdn'],
        (int)$pkg['amount'],
        $txRef,
        $customerEmail
    );

    if (!$collect['ok'] && $collect['otpRequired'] && $otpMode !== false) {
        $otpRes = $client->sendCollectionOtp($phoneParsed['msisdn'], $otpCodeType);
        if (!$otpRes['ok']) {
            $store->markFailed($txRef, $otpRes['message'], $otpRes['raw']);
            eversendLog("OTP fallback failed ref=$txRef msg=" . $otpRes['message']);
            jsonResponse(400, ['ok' => false, 'code' => 'OTP_FAILED', 'error' => $otpRes['message']]);
        }

        $store->updateAfterInitiation($txRef, 'otp_required', null, $otpRes['pinId'], null, $otpRes['raw']);
        $saved = $store->getByRef($txRef);
        jsonResponse(200, array_merge(formatPublicTxResponse($saved), [
            'codeType' => $otpCodeType,
            'message' => 'Verify your mobile number with the code just sent via ' . strtoupper($otpCodeType) . '.',
        ]));
    }

    if (!$collect['ok']) {
        $store->markFailed($txRef, $collect['message'], $collect['raw']);
        eversendLog("Initiate failed ref=$txRef http={$collect['httpStatus']} msg=" . $collect['message']);
        jsonResponse(400, ['ok' => false, 'code' => 'COLLECTION_FAILED', 'error' => $collect['message']]);
    }

    if ($collect['status'] === 'successful') {
        $fulfilled = $store->fulfillPaidTransaction($txRef, $collect['providerTxId'], $collect['raw']) ?? $store->getByRef($txRef);
        jsonResponse(200, formatPublicTxResponse($fulfilled));
    }

    $store->updateAfterInitiation($txRef, 'pending', $collect['providerTxId'], null, null, $collect['raw']);
    $saved = $store->getByRef($txRef);
    eversendLog("Initiated ref=$txRef provider=" . ($collect['providerTxId'] ?? 'none') . " sku={$pkg['sku']} ugx={$pkg['amount']}");
    jsonResponse(200, formatPublicTxResponse($saved));
} catch (Throwable $e) {
    eversendLog('Initiate exception: ' . $e->getMessage());
    jsonResponse(500, ['ok' => false, 'code' => 'SERVER_ERROR', 'error' => 'Unable to start payment right now. Please try again.']);
}
