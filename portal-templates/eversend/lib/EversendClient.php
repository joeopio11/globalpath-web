<?php
declare(strict_types=1);

/**
 * Lightweight PHP 8.1 client for Eversend v1 Collections & Transactions APIs.
 */
final class EversendClient
{
    private string $baseUrl;
    private string $clientId;
    private string $clientSecret;
    private string $webhookSecret;
    private ?string $cachedToken = null;

    public function __construct(array $config)
    {
        $this->baseUrl = rtrim((string)($config['base_url'] ?? 'https://api.eversend.co/v1'), '/');
        $this->clientId = trim((string)($config['client_id'] ?? ''));
        $this->clientSecret = trim((string)($config['client_secret'] ?? ''));
        $this->webhookSecret = trim((string)($config['webhook_secret'] ?? ''));
    }

    public function isConfigured(): bool
    {
        return $this->clientId !== '' && $this->clientSecret !== '';
    }

    /**
     * Fetches a fresh Bearer token from GET /auth/token.
     */
    public function getAccessToken(): string
    {
        if ($this->cachedToken !== null) {
            return $this->cachedToken;
        }

        $res = $this->requestJson('GET', '/auth/token', [
            'clientId: ' . $this->clientId,
            'clientSecret: ' . $this->clientSecret,
        ]);

        if (!$res['ok']) {
            throw new RuntimeException('Eversend auth failed (HTTP ' . $res['status'] . '): ' . $res['message']);
        }

        $token = $res['json']['token']
            ?? ($res['json']['data']['token'] ?? null);

        if (!is_string($token) || $token === '') {
            throw new RuntimeException('Eversend auth response did not include a token.');
        }

        $this->cachedToken = $token;
        return $token;
    }

    /**
     * Triggers an Eversend verification OTP to the payer phone (POST /collections/otp).
     *
     * @return array{ok: bool, pinId?: string, message: string, raw: array}
     */
    public function sendCollectionOtp(string $msisdn, string $codeType = 'sms'): array
    {
        $token = $this->getAccessToken();
        $res = $this->requestJson('POST', '/collections/otp', [
            'Authorization: Bearer ' . $token,
        ], [
            'phone' => $msisdn,
            'code_type' => $codeType === 'whatsapp' ? 'whatsapp' : 'sms',
        ]);

        $json = $res['json'];
        $pinId = $json['data']['pinId'] ?? ($json['pinId'] ?? null);

        if (!$res['ok'] || !is_string($pinId) || $pinId === '') {
            return [
                'ok' => false,
                'message' => $res['message'] ?: 'Could not dispatch Eversend OTP.',
                'raw' => $json,
            ];
        }

        return [
            'ok' => true,
            'pinId' => $pinId,
            'message' => (string)($json['message'] ?? 'Verification code sent.'),
            'raw' => $json,
        ];
    }

    /**
     * Initiates a Uganda UGX Mobile Money collection via POST /collections/momo.
     *
     * @param ?array{pinId: string, pin: string} $otp
     * @return array{ok: bool, otpRequired: bool, providerTxId: ?string, status: string, message: string, httpStatus: int, raw: array}
     */
    public function initiateMomoCollection(
        string $msisdn,
        int $amountUgx,
        string $transactionRef,
        string $email,
        ?array $otp = null
    ): array {
        $token = $this->getAccessToken();
        $payload = [
            'phone' => $msisdn,
            'amount' => $amountUgx,
            'country' => 'UG',
            'currency' => 'UGX',
            'customer' => [
                'email' => $email,
            ],
            'transactionRef' => $transactionRef,
        ];

        if ($otp !== null && $otp['pinId'] !== '' && $otp['pin'] !== '') {
            $payload['otp'] = [
                'pinId' => $otp['pinId'],
                'pin' => $otp['pin'],
            ];
        }

        $res = $this->requestJson('POST', '/collections/momo', [
            'Authorization: Bearer ' . $token,
        ], $payload);

        $json = $res['json'];
        $data = is_array($json['data'] ?? null) ? $json['data'] : $json;
        $msgLower = strtolower($res['message']);

        if (!$res['ok']) {
            $needsOtp = $otp === null && (
                str_contains($msgLower, 'otp')
                || str_contains($msgLower, 'pinid')
                || str_contains($msgLower, 'pin id')
                || str_contains($msgLower, 'whitelist')
                || str_contains($msgLower, 'verify')
            );

            return [
                'ok' => false,
                'otpRequired' => $needsOtp,
                'providerTxId' => null,
                'status' => 'failed',
                'message' => $res['message'] ?: 'Mobile Money initiation declined.',
                'httpStatus' => $res['status'],
                'raw' => $json,
            ];
        }

        $providerTxId = $data['transactionId']
            ?? ($data['id'] ?? ($json['transactionId'] ?? null));
        $normalized = self::normalizeStatus((string)($data['status'] ?? 'pending'));

        return [
            'ok' => true,
            'otpRequired' => false,
            'providerTxId' => is_string($providerTxId) || is_int($providerTxId) ? (string)$providerTxId : null,
            'status' => $normalized,
            'message' => (string)($json['message'] ?? 'Collection prompt dispatched.'),
            'httpStatus' => $res['status'],
            'raw' => $json,
        ];
    }

    /**
     * Queries a single transaction status via GET /transactions/{id}.
     *
     * @return array{ok: bool, status: string, amount?: float, currency?: string, raw: array}
     */
    public function getTransactionStatus(string $idOrRef): array
    {
        $token = $this->getAccessToken();
        $res = $this->requestJson('GET', '/transactions/' . rawurlencode($idOrRef), [
            'Authorization: Bearer ' . $token,
        ]);

        if (!$res['ok']) {
            return [
                'ok' => false,
                'status' => 'pending',
                'raw' => $res['json'],
            ];
        }

        $json = $res['json'];
        $data = is_array($json['data'] ?? null) ? $json['data'] : $json;

        return [
            'ok' => true,
            'status' => self::normalizeStatus((string)($data['status'] ?? 'pending')),
            'amount' => isset($data['amount']) ? (float)$data['amount'] : null,
            'currency' => isset($data['currency']) ? strtoupper((string)$data['currency']) : null,
            'raw' => $json,
        ];
    }

    /**
     * Verifies X-Eversend-Signature HMAC-SHA512 over raw body bytes.
     */
    public function verifyWebhookSignature(string $rawBody, string $signatureHeader): bool
    {
        if ($this->webhookSecret === '' || $signatureHeader === '') {
            return false;
        }
        $expected = hash_hmac('sha512', $rawBody, $this->webhookSecret);
        return hash_equals(strtolower($expected), strtolower(trim($signatureHeader)));
    }

    public static function normalizeStatus(string $rawStatus): string
    {
        $s = strtolower(trim($rawStatus));
        if (in_array($s, ['successful', 'success', 'completed', 'complete', 'settled'], true)) {
            return 'successful';
        }
        if (in_array($s, ['failed', 'declined', 'rejected', 'cancelled', 'canceled', 'expired', 'error'], true)) {
            return 'failed';
        }
        return 'pending';
    }

    /**
     * @param string[] $headers
     * @return array{ok: bool, status: int, message: string, json: array}
     */
    private function requestJson(string $method, string $path, array $headers = [], ?array $body = null): array
    {
        $ch = curl_init($this->baseUrl . $path);
        $allHeaders = array_merge([
            'Accept: application/json',
            'Content-Type: application/json',
        ], $headers);

        $opts = [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 10,
            CURLOPT_TIMEOUT => 25,
            CURLOPT_HTTPHEADER => $allHeaders,
            CURLOPT_CUSTOMREQUEST => $method,
        ];

        if ($body !== null) {
            $opts[CURLOPT_POSTFIELDS] = json_encode($body, JSON_UNESCAPED_SLASHES);
        } elseif ($method === 'GET' && $path === '/auth/token') {
            $opts[CURLOPT_POSTFIELDS] = '{}';
        }

        curl_setopt_array($ch, $opts);
        $raw = curl_exec($ch);
        $err = curl_error($ch);
        $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($raw === false) {
            return [
                'ok' => false,
                'status' => 0,
                'message' => 'Network error contacting Eversend: ' . $err,
                'json' => [],
            ];
        }

        $decoded = json_decode((string)$raw, true);
        if (!is_array($decoded)) {
            $decoded = ['raw' => (string)$raw];
        }

        $msg = (string)($decoded['message'] ?? ($decoded['error'] ?? ''));
        if ($msg === '' && isset($decoded['data']['message'])) {
            $msg = (string)$decoded['data']['message'];
        }

        $isSuccess = $httpCode >= 200 && $httpCode < 300;
        return [
            'ok' => $isSuccess,
            'status' => $httpCode,
            'message' => $msg,
            'json' => $decoded,
        ];
    }
}
