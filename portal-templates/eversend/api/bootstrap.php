<?php
declare(strict_types=1);

require_once __DIR__ . '/../lib/catalog.php';
require_once __DIR__ . '/../lib/EversendClient.php';
require_once __DIR__ . '/../lib/BillingStore.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

/**
 * Resolves Eversend config securely from outside public_html first,
 * falling back to legacy includes/ only if present locally.
 */
function loadEversendConfig(): array
{
    $candidates = [
        dirname(__DIR__, 3) . '/private/eversend_config.php',
        '/home2/globaath/private/eversend_config.php',
        dirname(__DIR__) . '/includes/eversend_config.php',
    ];

    foreach ($candidates as $path) {
        if (is_file($path)) {
            $loaded = require $path;
            if (is_array($loaded)) {
                return $loaded;
            }
        }
    }

    return [];
}

function loadBillingDb(): mysqli
{
    $configFile = dirname(__DIR__) . '/includes/config.php';
    if (!is_file($configFile)) {
        throw new RuntimeException('Billing includes/config.php not found.');
    }

    require_once $configFile;

    if (isset($mysqli) && $mysqli instanceof mysqli && !$mysqli->connect_error) {
        return $mysqli;
    }

    if (defined('DATABASE_HOST') && defined('DATABASE_NAME') && defined('DATABASE_USER') && defined('DATABASE_PASS')) {
        $conn = new mysqli(DATABASE_HOST, DATABASE_USER, DATABASE_PASS, DATABASE_NAME);
        if ($conn->connect_error) {
            throw new RuntimeException('Database connection failed.');
        }
        return $conn;
    }

    throw new RuntimeException('Database connection handle unavailable.');
}

function readJsonBody(): array
{
    $raw = file_get_contents('php://input');
    if (!is_string($raw) || trim($raw) === '') {
        return $_POST ?: [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function jsonResponse(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function eversendLog(string $line): void
{
    $privateDir = dirname(__DIR__, 3) . '/private';
    $logFile = is_dir($privateDir) && is_writable($privateDir)
        ? $privateDir . '/eversend.log'
        : dirname(__DIR__) . '/logs/eversend.log';
    $logDir = dirname($logFile);
    if (!is_dir($logDir)) {
        @mkdir($logDir, 0750, true);
    }
    if (is_dir($logDir) && is_writable($logDir)) {
        @file_put_contents(
            $logFile,
            '[' . date('Y-m-d H:i:s') . '] ' . $line . "\n",
            FILE_APPEND
        );
    }
}

function formatPublicTxResponse(array $tx): array
{
    $msisdn = (string)$tx['msisdn'];
    $msisdnDisplay = strlen($msisdn) >= 13
        ? '+256 ' . substr($msisdn, 4, 3) . ' ' . substr($msisdn, 7, 3) . ' ' . substr($msisdn, 10)
        : $msisdn;

    $voucher = null;
    if (!empty($tx['voucher_username'])) {
        $voucher = [
            'username' => (string)$tx['voucher_username'],
            'password' => (string)($tx['voucher_password'] ?? ''),
        ];
    }

    return [
        'ok' => true,
        'status' => (string)$tx['status'],
        'transactionRef' => (string)$tx['transaction_ref'],
        'providerTxId' => $tx['provider_tx_id'] ?: null,
        'pinId' => $tx['pin_id'] ?: null,
        'tab' => (string)$tx['tab'],
        'sku' => (string)$tx['sku'],
        'packageLabel' => (string)$tx['package_label'],
        'amountUgx' => (int)$tx['amount_ugx'],
        'carrier' => (string)$tx['carrier'],
        'msisdnDisplay' => $msisdnDisplay,
        'billingPhone' => (string)$tx['billing_phone'],
        'accountRef' => (string)$tx['account_ref'],
        'voucher' => $voucher,
        'failureReason' => $tx['failure_reason'] ?: null,
    ];
}
