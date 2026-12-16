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
        jsonResponse(503, ['ok' => false, 'code' => 'NOT_CONFIGURED', 'error' => 'Eversend API credentials missing.']);
    }

    $body = readJsonBody();
    $ref = trim((string)($body['transactionRef'] ?? ''));
    $action = strtolower(trim((string)($body['action'] ?? 'verify')));

    if ($ref === '') {
        jsonResponse(400, ['ok' => false, 'code' => 'MISSING_REF', 'error' => 'Transaction reference required.']);
    }

    $db = loadBillingDb();
    $store = new BillingStore($db);
    $tx = $store->getByRef($ref);

    if (!$tx) {
        jsonResponse(404, ['ok' => false, 'code' => 'NOT_FOUND', 'error' => 'Transaction not found.']);
    }

    if ($tx['status'] === 'successful') {
        jsonResponse(200, formatPublicTxResponse($tx));
    }

    if ($action === 'resend') {
        $codeType = strtolower(trim((string)($body['codeType'] ?? 'sms'))) === 'whatsapp' ? 'whatsapp' : 'sms';
        $otpRes = $client->sendCollectionOtp((string)$tx['msisdn'], $codeType);
        if (!$otpRes['ok']) {
            jsonResponse(400, ['ok' => false, 'code' => 'OTP_RESEND_FAILED', 'error' => $otpRes['message']]);
        }

        $store->updateAfterInitiation($ref, 'otp_required', null, $otpRes['pinId'], null, $otpRes['raw']);
        $updated = $store->getByRef($ref);
        jsonResponse(200, array_merge(formatPublicTxResponse($updated), [
            'codeType' => $codeType,
            'message' => 'Fresh verification code sent via ' . strtoupper($codeType) . '.',
        ]));
    }

    $pin = preg_replace('/\s+/', '', (string)($body['pin'] ?? ''));
    $pinId = trim((string)($body['pinId'] ?? ($tx['pin_id'] ?? '')));

    if ($pin === '' || $pinId === '') {
        jsonResponse(400, ['ok' => false, 'code' => 'INVALID_OTP', 'error' => 'Enter the verification code sent to your phone.']);
    }

    $collect = $client->initiateMomoCollection(
        (string)$tx['msisdn'],
        (int)$tx['amount_ugx'],
        $ref,
        (string)($tx['customer_email'] ?: ($config['default_customer_email'] ?? 'billing@globalpath.net')),
        ['pinId' => $pinId, 'pin' => $pin]
    );

    if (!$collect['ok']) {
        // Keep status otp_required on wrong PIN so customer can retry, unless rejected outright
        if (str_contains(strtolower($collect['message']), 'otp') || str_contains(strtolower($collect['message']), 'pin')) {
            jsonResponse(400, ['ok' => false, 'code' => 'INVALID_OTP', 'error' => $collect['message']]);
        }
        $store->markFailed($ref, $collect['message'], $collect['raw']);
        jsonResponse(400, ['ok' => false, 'code' => 'COLLECTION_FAILED', 'error' => $collect['message']]);
    }

    if ($collect['status'] === 'successful') {
        $fulfilled = $store->fulfillPaidTransaction($ref, $collect['providerTxId'], $collect['raw']) ?? $store->getByRef($ref);
        jsonResponse(200, formatPublicTxResponse($fulfilled));
    }

    $store->updateAfterInitiation($ref, 'pending', $collect['providerTxId'], $pinId, null, $collect['raw']);
    $updated = $store->getByRef($ref);
    eversendLog("OTP verified & collection started ref=$ref provider=" . ($collect['providerTxId'] ?? 'none'));
    jsonResponse(200, formatPublicTxResponse($updated));
} catch (Throwable $e) {
    eversendLog('OTP handler exception: ' . $e->getMessage());
    jsonResponse(500, ['ok' => false, 'code' => 'SERVER_ERROR', 'error' => 'Unable to verify code right now.']);
}
