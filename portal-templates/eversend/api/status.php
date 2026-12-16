<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(405, ['ok' => false, 'code' => 'METHOD_NOT_ALLOWED', 'error' => 'Use GET.']);
}

try {
    $ref = trim((string)($_GET['ref'] ?? ''));
    if ($ref === '') {
        jsonResponse(400, ['ok' => false, 'code' => 'MISSING_REF', 'error' => 'Missing ref query parameter.']);
    }

    $db = loadBillingDb();
    $store = new BillingStore($db);
    $tx = $store->getByRef($ref);

    if (!$tx) {
        jsonResponse(404, ['ok' => false, 'code' => 'NOT_FOUND', 'error' => 'Transaction not found.']);
    }

    if ($tx['status'] === 'pending') {
        $config = loadEversendConfig();
        $client = new EversendClient($config);
        $lookupKey = !empty($tx['provider_tx_id']) ? (string)$tx['provider_tx_id'] : (string)$tx['transaction_ref'];

        if ($client->isConfigured()) {
            $remote = $client->getTransactionStatus($lookupKey);
            if ($remote['ok']) {
                if ($remote['status'] === 'successful') {
                    $amtOk = !isset($remote['amount']) || $remote['amount'] >= (float)$tx['amount_ugx'];
                    $curOk = empty($remote['currency']) || $remote['currency'] === 'UGX';
                    if ($amtOk && $curOk) {
                        $tx = $store->fulfillPaidTransaction($ref, $tx['provider_tx_id'] ?: null, $remote['raw']) ?? $tx;
                    } else {
                        $store->markFailed($ref, 'Payment amount/currency mismatch.', $remote['raw']);
                        $tx = $store->getByRef($ref) ?? $tx;
                    }
                } elseif ($remote['status'] === 'failed') {
                    $reason = (string)($remote['raw']['data']['message'] ?? $remote['raw']['message'] ?? 'Mobile Money payment was declined or expired.');
                    $store->markFailed($ref, $reason, $remote['raw']);
                    $tx = $store->getByRef($ref) ?? $tx;
                }
            }
        }
    }

    jsonResponse(200, formatPublicTxResponse($tx));
} catch (Throwable $e) {
    eversendLog('Status check exception: ' . $e->getMessage());
    jsonResponse(500, ['ok' => false, 'code' => 'SERVER_ERROR', 'error' => 'Could not check payment status.']);
}
