<?php
declare(strict_types=1);

/**
 * Authoritative package pricing & Ugandan MSISDN helpers.
 * Prices are always resolved server-side from SKU so client payloads cannot tamper with amounts.
 */
final class BillingCatalog
{
    /**
     * @return array<string, array{tab: string, sku: string, label: string, uptime: ?string, amount: int, spec: string}>
     */
    public static function packages(): array
    {
        return [
            '12' => [
                'tab' => 'vouchers',
                'sku' => '12',
                'label' => '12 Hours Pass',
                'uptime' => '12',
                'amount' => 600,
                'spec' => '12 Hours · Auto speed · 1 Device · Unlimited',
            ],
            '24' => [
                'tab' => 'vouchers',
                'sku' => '24',
                'label' => '24 Hours Pass',
                'uptime' => '24',
                'amount' => 1000,
                'spec' => '24 Hours · Auto speed · 1 Device · Unlimited',
            ],
            '30' => [
                'tab' => 'vouchers',
                'sku' => '30',
                'label' => '30 Days Pass',
                'uptime' => '30',
                'amount' => 25000,
                'spec' => '30 Days · Auto speed · 1 Device · Unlimited',
            ],
            'bronze' => [
                'tab' => 'monthly',
                'sku' => 'bronze',
                'label' => 'BRONZE (25 Mbps)',
                'uptime' => null,
                'amount' => 280000,
                'spec' => 'UP TO 25 Mbps · Unlimited monthly data',
            ],
            'silver' => [
                'tab' => 'monthly',
                'sku' => 'silver',
                'label' => 'SILVER (30 Mbps)',
                'uptime' => null,
                'amount' => 320000,
                'spec' => 'UP TO 30 Mbps · Unlimited monthly data',
            ],
            'gold' => [
                'tab' => 'monthly',
                'sku' => 'gold',
                'label' => 'GOLD (50 Mbps)',
                'uptime' => null,
                'amount' => 400000,
                'spec' => 'UP TO 50 Mbps · Unlimited monthly data',
            ],
            'platinum' => [
                'tab' => 'monthly',
                'sku' => 'platinum',
                'label' => 'PLATINUM (100 Mbps)',
                'uptime' => null,
                'amount' => 750000,
                'spec' => 'UP TO 100 Mbps · Unlimited monthly data',
            ],
        ];
    }

    public static function resolvePackage(string $sku): ?array
    {
        $key = strtolower(trim($sku));
        $all = self::packages();
        return $all[$key] ?? null;
    }

    /**
     * Normalizes Ugandan mobile numbers into:
     *   - msisdn: +2567XXXXXXXX (for Eversend API)
     *   - billingPhone: 07XXXXXXXX (for legacy see_voucher.php compatibility)
     *   - carrier: MTN MoMo | Airtel Money | Mobile Money
     *
     * @return ?array{msisdn: string, billingPhone: string, carrier: string}
     */
    public static function parseUgandaPhone(string $raw): ?array
    {
        $digits = preg_replace('/\D+/', '', $raw) ?? '';
        if (preg_match('/^07\d{8}$/', $digits)) {
            $local = $digits;
        } elseif (preg_match('/^2567\d{8}$/', $digits)) {
            $local = '0' . substr($digits, 3);
        } elseif (preg_match('/^7\d{8}$/', $digits)) {
            $local = '0' . $digits;
        } else {
            return null;
        }

        $prefix = substr($local, 0, 3);
        $carrier = 'Mobile Money';
        if (in_array($prefix, ['077', '078', '076', '079'], true)) {
            $carrier = 'MTN MoMo';
        } elseif (in_array($prefix, ['070', '075', '074'], true)) {
            $carrier = 'Airtel Money';
        }

        return [
            'msisdn' => '+256' . substr($local, 1),
            'billingPhone' => $local,
            'carrier' => $carrier,
        ];
    }
}
