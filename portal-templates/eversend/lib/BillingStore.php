<?php
declare(strict_types=1);

/**
 * Atomic transaction & fulfillment persistence backed by Globalpath MySQL tables:
 *   - eversend_transactions (idempotent ledger created on first use)
 *   - vochure / billing     (instant hotspot voucher issuance & retrieval)
 *   - subscription          (monthly business internet payment ledger)
 */
final class BillingStore
{
    private mysqli $db;

    public function __construct(mysqli $db)
    {
        $this->db = $db;
        $this->ensureSchema();
    }

    public function ensureSchema(): void
    {
        $sql = <<<'SQL'
CREATE TABLE IF NOT EXISTS `eversend_transactions` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `transaction_ref` VARCHAR(64) NOT NULL,
  `provider_tx_id` VARCHAR(128) DEFAULT NULL,
  `pin_id` VARCHAR(128) DEFAULT NULL,
  `tab` VARCHAR(24) NOT NULL,
  `sku` VARCHAR(32) NOT NULL,
  `package_label` VARCHAR(128) NOT NULL,
  `uptime` VARCHAR(16) DEFAULT NULL,
  `amount_ugx` INT NOT NULL,
  `msisdn` VARCHAR(24) NOT NULL,
  `billing_phone` VARCHAR(24) NOT NULL,
  `customer_name` VARCHAR(160) DEFAULT '',
  `customer_email` VARCHAR(160) DEFAULT '',
  `account_ref` VARCHAR(120) DEFAULT '',
  `carrier` VARCHAR(48) NOT NULL,
  `status` VARCHAR(24) NOT NULL DEFAULT 'pending',
  `voucher_username` VARCHAR(128) DEFAULT NULL,
  `voucher_password` VARCHAR(128) DEFAULT NULL,
  `failure_reason` VARCHAR(255) DEFAULT NULL,
  `raw_response` TEXT DEFAULT NULL,
  `fulfilled_at` DATETIME DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_transaction_ref` (`transaction_ref`),
  KEY `idx_provider_tx_id` (`provider_tx_id`),
  KEY `idx_status_created` (`status`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
SQL;
        if (!$this->db->query($sql)) {
            throw new RuntimeException('Failed initializing eversend_transactions table: ' . $this->db->error);
        }
    }

    public function hasVoucherStock(string $uptime): bool
    {
        $stmt = $this->db->prepare('SELECT COUNT(*) AS cnt FROM `vochure` WHERE `uptime` = ?');
        $stmt->bind_param('s', $uptime);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return ((int)($row['cnt'] ?? 0)) > 0;
    }

    public function createTransaction(array $tx): void
    {
        $stmt = $this->db->prepare(
            'INSERT INTO `eversend_transactions`
            (`transaction_ref`, `provider_tx_id`, `pin_id`, `tab`, `sku`, `package_label`, `uptime`, `amount_ugx`,
             `msisdn`, `billing_phone`, `customer_name`, `customer_email`, `account_ref`, `carrier`, `status`, `failure_reason`, `raw_response`)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->bind_param(
            'sssssssisssssssss',
            $tx['transaction_ref'],
            $tx['provider_tx_id'],
            $tx['pin_id'],
            $tx['tab'],
            $tx['sku'],
            $tx['package_label'],
            $tx['uptime'],
            $tx['amount_ugx'],
            $tx['msisdn'],
            $tx['billing_phone'],
            $tx['customer_name'],
            $tx['customer_email'],
            $tx['account_ref'],
            $tx['carrier'],
            $tx['status'],
            $tx['failure_reason'],
            $tx['raw_response']
        );
        $ok = $stmt->execute();
        $err = $stmt->error;
        $stmt->close();
        if (!$ok) {
            throw new RuntimeException('Could not save transaction: ' . $err);
        }
    }

    public function getByRef(string $ref): ?array
    {
        $stmt = $this->db->prepare('SELECT * FROM `eversend_transactions` WHERE `transaction_ref` = ? LIMIT 1');
        $stmt->bind_param('s', $ref);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc() ?: null;
        $stmt->close();
        return $row;
    }

    public function getByProviderIdOrRef(string $idOrRef): ?array
    {
        $stmt = $this->db->prepare(
            'SELECT * FROM `eversend_transactions` WHERE `transaction_ref` = ? OR `provider_tx_id` = ? LIMIT 1'
        );
        $stmt->bind_param('ss', $idOrRef, $idOrRef);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc() ?: null;
        $stmt->close();
        return $row;
    }

    public function updateAfterInitiation(
        string $ref,
        string $status,
        ?string $providerTxId,
        ?string $pinId,
        ?string $failureReason,
        array $raw
    ): void {
        $rawJson = json_encode($raw, JSON_UNESCAPED_SLASHES);
        $stmt = $this->db->prepare(
            'UPDATE `eversend_transactions`
             SET `status` = ?,
                 `provider_tx_id` = COALESCE(?, `provider_tx_id`),
                 `pin_id` = COALESCE(?, `pin_id`),
                 `failure_reason` = ?,
                 `raw_response` = ?
             WHERE `transaction_ref` = ?'
        );
        $stmt->bind_param('ssssss', $status, $providerTxId, $pinId, $failureReason, $rawJson, $ref);
        $stmt->execute();
        $stmt->close();
    }

    public function markFailed(string $ref, string $reason, array $raw = []): void
    {
        $rawJson = $raw ? json_encode($raw, JSON_UNESCAPED_SLASHES) : null;
        $stmt = $this->db->prepare(
            'UPDATE `eversend_transactions`
             SET `status` = "failed", `failure_reason` = ?, `raw_response` = COALESCE(?, `raw_response`)
             WHERE `transaction_ref` = ? AND `fulfilled_at` IS NULL'
        );
        $stmt->bind_param('sss', $reason, $rawJson, $ref);
        $stmt->execute();
        $stmt->close();
    }

    /**
     * Idempotently fulfills a confirmed Eversend transaction:
     *   - For Wi-Fi vouchers: pops one voucher from `vochure`, records into `billing` (with `07XXXXXXXX` phone for see_voucher.php).
     *   - For Monthly plans: inserts a row into `subscription`.
     * Uses compare-and-swap on fulfilled_at IS NULL so concurrent webhook + status poll never double-fulfills.
     */
    public function fulfillPaidTransaction(string $ref, ?string $providerTxId = null, array $raw = []): ?array
    {
        $this->db->begin_transaction();
        try {
            $sel = $this->db->prepare('SELECT * FROM `eversend_transactions` WHERE `transaction_ref` = ? FOR UPDATE');
            $sel->bind_param('s', $ref);
            $sel->execute();
            $tx = $sel->get_result()->fetch_assoc();
            $sel->close();

            if (!$tx) {
                $this->db->rollback();
                return null;
            }

            if ($tx['fulfilled_at'] !== null) {
                $this->db->commit();
                return $tx;
            }

            // Claim fulfillment slot atomically
            $rawJson = $raw ? json_encode($raw, JSON_UNESCAPED_SLASHES) : null;
            $claim = $this->db->prepare(
                'UPDATE `eversend_transactions`
                 SET `status` = "successful",
                     `provider_tx_id` = COALESCE(?, `provider_tx_id`),
                     `raw_response` = COALESCE(?, `raw_response`),
                     `fulfilled_at` = NOW()
                 WHERE `transaction_ref` = ? AND `fulfilled_at` IS NULL'
            );
            $claim->bind_param('sss', $providerTxId, $rawJson, $ref);
            $claim->execute();
            $claimed = $claim->affected_rows;
            $claim->close();

            if ($claimed !== 1) {
                $this->db->commit();
                return $this->getByRef($ref);
            }

            if ($tx['tab'] === 'vouchers') {
                $uptime = (string)$tx['uptime'];
                $vStmt = $this->db->prepare('SELECT `id`, `username`, `password` FROM `vochure` WHERE `uptime` = ? LIMIT 1 FOR UPDATE');
                $vStmt->bind_param('s', $uptime);
                $vStmt->execute();
                $voucher = $vStmt->get_result()->fetch_assoc();
                $vStmt->close();

                if ($voucher) {
                    $vId = (int)$voucher['id'];
                    $vUser = (string)$voucher['username'];
                    $vPass = (string)$voucher['password'];
                    $priceStr = (string)$tx['amount_ugx'];
                    $billingPhone = (string)$tx['billing_phone'];
                    $statusLabel = 'Paid';
                    $methodLabel = 'Eversend ' . (string)$tx['carrier'];

                    $ins = $this->db->prepare(
                        'INSERT INTO `billing` (`price`, `package`, `phone`, `username`, `password`, `external_reference`, `status`, `method`)
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
                    );
                    $ins->bind_param('ssssssss', $priceStr, $uptime, $billingPhone, $vUser, $vPass, $ref, $statusLabel, $methodLabel);
                    $ins->execute();
                    $ins->close();

                    $del = $this->db->prepare('DELETE FROM `vochure` WHERE `id` = ?');
                    $del->bind_param('i', $vId);
                    $del->execute();
                    $del->close();

                    $upd = $this->db->prepare(
                        'UPDATE `eversend_transactions` SET `voucher_username` = ?, `voucher_password` = ? WHERE `transaction_ref` = ?'
                    );
                    $upd->bind_param('sss', $vUser, $vPass, $ref);
                    $upd->execute();
                    $upd->close();
                } else {
                    // Payment succeeded but stock empty — flag clearly for instant support fulfillment
                    $upd = $this->db->prepare(
                        'UPDATE `eversend_transactions` SET `failure_reason` = ? WHERE `transaction_ref` = ?'
                    );
                    $msg = 'Payment confirmed, awaiting manual voucher issuance.';
                    $upd->bind_param('ss', $msg, $ref);
                    $upd->execute();
                    $upd->close();
                }
            } else {
                // Monthly Business Plan -> insert into existing `subscription` table
                $who = trim((string)$tx['customer_name']);
                $acc = trim((string)$tx['account_ref']);
                $label = (string)$tx['package_label'];
                $summaryName = $who !== '' ? $who : ($acc !== '' ? $acc : 'Online Portal Client');
                if ($acc !== '' && $who !== '') {
                    $summaryName .= " ({$acc})";
                }
                $summaryName = substr($summaryName . ' · ' . $label, 0, 190);
                $phoneStr = (string)$tx['billing_phone'];
                $amountStr = (string)$tx['amount_ugx'];

                $sub = $this->db->prepare(
                    'INSERT INTO `subscription` (`customer_name`, `phone`, `amount`, `reference_number`) VALUES (?, ?, ?, ?)'
                );
                $sub->bind_param('ssss', $summaryName, $phoneStr, $amountStr, $ref);
                $sub->execute();
                $sub->close();
            }

            $this->db->commit();
            return $this->getByRef($ref);
        } catch (Throwable $e) {
            $this->db->rollback();
            throw $e;
        }
    }
}
