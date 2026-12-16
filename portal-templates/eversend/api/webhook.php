<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, ['ok' => false, 'error' => 'Method not allowed']);
}

$rawBody = file_get_contents('php://input');
if (!is_string($rawBody) || $rawBody === '') {
    jsonResponse(400, ['ok' => false, 'error' => 'Empty webhook body']);
}

try {
    $config = loadEversendConfig();
    $client = new EversendClient($config);

    $signature = $_SERVER['HTTP_X_EVERSEND_SIGNATURE'] ?? '';
    if ($signature === '' && function_exists('getallheaders')) {
        foreach (getallheaders() as $k => $v) {
            if (strcasecmp((string)$k, 'X-Eversend-Signature') === 0) {
                $signature = (string)$v;
                break;
            }
        }
    }

    if (!$client->verifyWebhookSignature($rawBody, $signature)) {
        eversendLog('Webhook rejected: invalid X-Eversend-Signature');
        jsonResponse(401, ['ok' => false, 'error' => 'Invalid webhook signature']);
    }

    $event = json_decode($rawBody, true);
    if (!is_array($event)) {
        jsonResponse(400, ['ok' => false, 'error' => 'Invalid JSON payload']);
    }

    $data = is_array($event['data'] ?? null) ? $event['data'] : $event;
    $txRef = trim((string)($data['transactionRef'] ?? ''));
    $providerId = trim((string)($data['transactionId'] ?? ($data['id'] ?? '')));

    $db = loadBillingDb();
    $store = new BillingStore($db);

    $tx = null;
    if ($txRef !== '') {
        $tx = $store->getByRef($txRef);
    }
    if (!$tx && $providerId !== '') {
        $tx = $store->getByProviderIdOrRef($providerId);
    }

    if (!$tx) {
        eversendLog("Webhook unmatched ref=$txRef provider=$providerId");
        jsonResponse(200, ['status' => 'ignored']);
    }

    $localRef = (string)$tx['transaction_ref'];
    $normalized = EversendClient::normalizeStatus((string)($data['status'] ?? ''));

    if ($normalized === 'successful') {
        $amount = isset($data['amount']) ? (float)$data['amount'] : (float)$tx['amount_ugx'];
        $currency = strtoupper((string)($data['currency'] ?? $data['destinationCurrency'] ?? 'UGX'));
        if ($currency !== 'UGX' || $amount < (float)$tx['amount_ugx']) {
            $store->markFailed($localRef, "Webhook amount/currency mismatch ({$currency} {$amount}).", $event);
            eversendLog("Webhook mismatch ref=$localRef {$currency} {$amount}");
            jsonResponse(200, ['status' => 'mismatch']);
        }

        $store->fulfillPaidTransaction($localRef, $providerId !== '' ? $providerId : null, $event);
        eversendLog("Webhook fulfilled ref=$localRef");
    } elseif ($normalized === 'failed') {
        $reason = (string)($data['message'] ?? $data['failureReason'] ?? 'Payment declined via Mobile Money.');
        $store->markFailed($localRef, $reason, $event);
        eversendLog("Webhook failed ref=$localRef reason=$reason");
    }

    jsonResponse(200, ['status' => 'ok']);
} catch (Throwable $e) {
    eversendLog('Webhook exception: ' . $e->getMessage());
    jsonResponse(500, ['ok' => false, 'error' => 'Webhook processing error']);
}
