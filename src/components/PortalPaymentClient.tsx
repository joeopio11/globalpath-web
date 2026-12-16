"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  HelpCircle,
  Loader2,
  MessageSquare,
  Phone,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Ticket,
  Wifi,
} from "lucide-react";
import {
  getBusinessPackages,
  WIFI_VOUCHER_PACKAGES,
} from "@/data/packages";
import { getWhatsAppUrl, SITE } from "@/data/site";

type BillingTab = "monthly" | "vouchers";
type PaymentMethod = "momo" | "card";
type OtpCodeType = "sms" | "whatsapp";

interface CarrierInfo {
  label: string;
  badgeClass: string;
}

interface VoucherResult {
  username: string;
  password: string;
}

interface ApiTxResponse {
  ok: boolean;
  code?: string;
  error?: string;
  message?: string;
  status?: "pending" | "otp_required" | "successful" | "failed";
  transactionRef?: string;
  pinId?: string | null;
  codeType?: OtpCodeType;
  tab?: BillingTab;
  sku?: string;
  packageLabel?: string;
  amountUgx?: number;
  carrier?: string;
  msisdnDisplay?: string;
  billingPhone?: string;
  accountRef?: string;
  voucher?: VoucherResult | null;
  failureReason?: string | null;
}

type CheckoutFlow =
  | { stage: "idle" }
  | {
      stage: "otp_required";
      transactionRef: string;
      pinId: string;
      codeType: OtpCodeType;
      carrier: string;
      msisdnDisplay: string;
      message: string;
    }
  | {
      stage: "pending";
      transactionRef: string;
      carrier: string;
      msisdnDisplay: string;
      amountUgx: number;
    }
  | {
      stage: "successful";
      transactionRef: string;
      tab: BillingTab;
      packageLabel: string;
      amountUgx: number;
      carrier: string;
      billingPhone: string;
      voucher: VoucherResult | null;
      note: string | null;
    }
  | {
      stage: "fallback";
      refCode: string;
      notice: string;
    }
  | {
      stage: "failed";
      transactionRef?: string;
      reason: string;
    };

const TIER_DOT_CLASSES: Record<string, string> = {
  bronze: "bg-gradient-to-br from-[#e2a77b] to-[#9b5e34]",
  silver: "bg-gradient-to-br from-[#f0f4f8] to-[#8ea3b4]",
  gold: "bg-gradient-to-br from-[#f8d774] to-[#c79124]",
  platinum: "bg-gradient-to-br from-[#b4f7fc] to-[#3bebf4]",
};

const VOUCHER_SKU_MAP: Record<string, string> = {
  "12-hours": "12",
  "24-hours": "24",
  "30-days": "30",
};

const API_BASE = "/globalpathbilling0/api";
const MAX_AUTO_POLLS = 30;

function normalizeUgandaPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (/^07\d{8}$/.test(digits)) return `256${digits.slice(1)}`;
  if (/^2567\d{8}$/.test(digits)) return digits;
  if (/^7\d{8}$/.test(digits)) return `256${digits}`;
  return null;
}

function detectCarrier(raw: string): CarrierInfo | null {
  const digits = raw.replace(/\D/g, "");
  let localPrefix = "";
  if (digits.startsWith("256") && digits.length >= 6) {
    localPrefix = `0${digits.slice(3, 5)}`;
  } else if (digits.startsWith("0") && digits.length >= 3) {
    localPrefix = digits.slice(0, 3);
  } else if (digits.startsWith("7") && digits.length >= 2) {
    localPrefix = `0${digits.slice(0, 2)}`;
  }

  if (["077", "078", "076", "079"].includes(localPrefix)) {
    return {
      label: "MTN MoMo",
      badgeClass:
        "border-[#facc15]/45 bg-[#facc15]/15 text-[#fde047]",
    };
  }
  if (["070", "075", "074"].includes(localPrefix)) {
    return {
      label: "Airtel Money",
      badgeClass:
        "border-[#f87171]/45 bg-[#f87171]/15 text-[#fca5a5]",
    };
  }
  return null;
}

function formatUgandaDisplay(normalized: string): string {
  return `+256 ${normalized.slice(3, 6)} ${normalized.slice(6, 9)} ${normalized.slice(9)}`;
}

async function postApiJson(path: string, body: Record<string, unknown>): Promise<{ httpStatus: number; data: ApiTxResponse }> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  let parsed: ApiTxResponse;
  try {
    parsed = (await res.json()) as ApiTxResponse;
  } catch {
    parsed = {
      ok: false,
      code: res.status === 404 ? "NOT_DEPLOYED" : "BAD_RESPONSE",
      error: "Live payment gateway did not return JSON.",
    };
  }
  return { httpStatus: res.status, data: parsed };
}

export function PortalPaymentClient() {
  const monthlyPlans = useMemo(() => getBusinessPackages(false), []);
  const [activeTab, setActiveTab] = useState<BillingTab>("monthly");
  const [selectedMonthlySlug, setSelectedMonthlySlug] = useState("silver");
  const [selectedVoucherSlug, setSelectedVoucherSlug] = useState("24-hours");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("momo");
  const [phoneInput, setPhoneInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [accountRef, setAccountRef] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [otpPin, setOtpPin] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [pollCount, setPollCount] = useState(0);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [flow, setFlow] = useState<CheckoutFlow>({ stage: "idle" });

  const selectedMonthly =
    monthlyPlans.find((p) => p.slug === selectedMonthlySlug) ?? monthlyPlans[1];
  const selectedVoucher =
    WIFI_VOUCHER_PACKAGES.find((p) => p.slug === selectedVoucherSlug) ??
    WIFI_VOUCHER_PACKAGES[1];

  const activeName =
    activeTab === "monthly" ? selectedMonthly.name : selectedVoucher.name;
  const activePriceLabel =
    activeTab === "monthly"
      ? selectedMonthly.priceLabel
      : selectedVoucher.priceLabel;
  const activeSpec =
    activeTab === "monthly"
      ? `UP TO ${selectedMonthly.speedLabel} ${selectedMonthly.unitLabel} · Unlimited monthly data`
      : `${selectedVoucher.validityLabel} · ${selectedVoucher.speedLabel} speed · ${selectedVoucher.deviceLimit} · Unlimited`;
  const activeSku =
    activeTab === "monthly"
      ? selectedMonthly.slug
      : VOUCHER_SKU_MAP[selectedVoucher.slug] ?? "24";

  const carrier = detectCarrier(phoneInput);
  const normalizedPhone = normalizeUgandaPhone(phoneInput);

  function resetCheckout() {
    setFlow({ stage: "idle" });
    setOtpPin("");
    setOtpError(null);
    setPollCount(0);
  }

  function handleTabChange(next: BillingTab) {
    setActiveTab(next);
    setPhoneError(null);
    resetCheckout();
  }

  const applyTxStatus = useCallback(
    (data: ApiTxResponse) => {
      if (data.status === "successful" && data.transactionRef) {
        setFlow({
          stage: "successful",
          transactionRef: data.transactionRef,
          tab: data.tab ?? activeTab,
          packageLabel: data.packageLabel ?? activeName,
          amountUgx: data.amountUgx ?? 0,
          carrier: data.carrier ?? carrier?.label ?? "Mobile Money",
          billingPhone: data.billingPhone ?? "",
          voucher: data.voucher ?? null,
          note: data.failureReason ?? null,
        });
        return;
      }

      if (data.status === "otp_required" && data.transactionRef && data.pinId) {
        setFlow({
          stage: "otp_required",
          transactionRef: data.transactionRef,
          pinId: data.pinId,
          codeType: data.codeType ?? "sms",
          carrier: data.carrier ?? carrier?.label ?? "Mobile Money",
          msisdnDisplay:
            data.msisdnDisplay ??
            (normalizedPhone ? formatUgandaDisplay(normalizedPhone) : phoneInput),
          message:
            data.message ??
            "Enter the verification code sent to your mobile number to continue.",
        });
        return;
      }

      if (data.status === "pending" && data.transactionRef) {
        setFlow({
          stage: "pending",
          transactionRef: data.transactionRef,
          carrier: data.carrier ?? carrier?.label ?? "Mobile Money",
          msisdnDisplay:
            data.msisdnDisplay ??
            (normalizedPhone ? formatUgandaDisplay(normalizedPhone) : phoneInput),
          amountUgx: data.amountUgx ?? 0,
        });
        return;
      }

      if (data.status === "failed") {
        setFlow({
          stage: "failed",
          transactionRef: data.transactionRef,
          reason:
            data.failureReason ??
            data.error ??
            "Mobile Money prompt was declined or expired. Please try again.",
        });
      }
    },
    [activeName, activeTab, carrier?.label, normalizedPhone, phoneInput]
  );

  const checkStatusOnce = useCallback(
    async (transactionRef: string) => {
      try {
        const res = await fetch(
          `${API_BASE}/status.php?ref=${encodeURIComponent(transactionRef)}`,
          { headers: { Accept: "application/json" }, cache: "no-store" }
        );
        if (!res.ok) return;
        const data = (await res.json()) as ApiTxResponse;
        if (data.ok && data.status && data.status !== "pending") {
          applyTxStatus(data);
        }
      } catch {
        // Ignore transient poll network errors; customer can retry or poll again
      }
    },
    [applyTxStatus]
  );

  useEffect(() => {
    if (flow.stage !== "pending" || pollCount >= MAX_AUTO_POLLS) return;
    const timer = window.setTimeout(() => {
      setPollCount((c) => c + 1);
      void checkStatusOnce(flow.transactionRef);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [checkStatusOnce, flow, pollCount]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fallbackCode = `GP-${activeSku.toUpperCase()}-${
      normalizedPhone ? normalizedPhone.slice(-4) : "CARD"
    }`;

    if (paymentMethod === "card") {
      setFlow({
        stage: "fallback",
        refCode: fallbackCode,
        notice: `Card and bank EFT payments for ${activeName} (${activePriceLabel}) are completed through our subscriber invoice portal or local billing desk.`,
      });
      return;
    }

    const valid = normalizeUgandaPhone(phoneInput);
    if (!valid) {
      setPhoneError(
        "Enter a valid Ugandan MTN or Airtel number (e.g. 0772 123 456 or +256772123456)."
      );
      return;
    }

    setPhoneError(null);
    setOtpError(null);
    setIsBusy(true);
    setPollCount(0);

    try {
      const { httpStatus, data } = await postApiJson("/initiate.php", {
        sku: activeSku,
        phone: valid,
        email: emailInput.trim(),
        accountRef: accountRef.trim(),
        customerName: accountRef.trim(),
      });

      if (
        httpStatus === 503 ||
        httpStatus === 404 ||
        data.code === "NOT_CONFIGURED" ||
        data.code === "NOT_DEPLOYED" ||
        data.code === "BAD_RESPONSE"
      ) {
        setFlow({
          stage: "fallback",
          refCode: `GP-${activeSku.toUpperCase()}-${valid.slice(-4)}`,
          notice: `Automated Eversend prompt for ${
            carrier?.label ?? "Mobile Money"
          } (${formatUgandaDisplay(
            valid
          )}) is awaiting server key activation. Complete instantly via our live portal or WhatsApp billing below.`,
        });
        return;
      }

      if (!data.ok) {
        setFlow({
          stage: "failed",
          reason:
            data.error ?? "Could not start Mobile Money payment. Please try again.",
        });
        return;
      }

      applyTxStatus(data);
    } catch {
      setFlow({
        stage: "fallback",
        refCode: `GP-${activeSku.toUpperCase()}-${valid.slice(-4)}`,
        notice:
          "Could not reach the instant Mobile Money gateway. Use our live billing portal or WhatsApp desk below to complete payment immediately.",
      });
    } finally {
      setIsBusy(false);
    }
  }

  async function handleOtpVerify(e: React.FormEvent) {
    e.preventDefault();
    if (flow.stage !== "otp_required") return;
    const cleanPin = otpPin.replace(/\s+/g, "");
    if (cleanPin.length < 4) {
      setOtpError("Enter the verification code sent to your phone.");
      return;
    }

    setOtpError(null);
    setIsBusy(true);
    setPollCount(0);
    try {
      const { data } = await postApiJson("/otp.php", {
        action: "verify",
        transactionRef: flow.transactionRef,
        pinId: flow.pinId,
        pin: cleanPin,
      });

      if (!data.ok) {
        if (data.code === "INVALID_OTP") {
          setOtpError(data.error ?? "Invalid verification code.");
        } else {
          setFlow({
            stage: "failed",
            transactionRef: flow.transactionRef,
            reason: data.error ?? "Verification failed. Please start again.",
          });
        }
        return;
      }

      applyTxStatus(data);
    } catch {
      setOtpError("Network error verifying code. Please retry.");
    } finally {
      setIsBusy(false);
    }
  }

  async function handleOtpResend(codeType: OtpCodeType) {
    if (flow.stage !== "otp_required" || isBusy) return;
    setOtpError(null);
    setIsBusy(true);
    try {
      const { data } = await postApiJson("/otp.php", {
        action: "resend",
        transactionRef: flow.transactionRef,
        codeType,
      });
      if (!data.ok) {
        setOtpError(data.error ?? "Could not resend OTP right now.");
        return;
      }
      applyTxStatus(data);
    } catch {
      setOtpError("Network error requesting a new code.");
    } finally {
      setIsBusy(false);
    }
  }

  function copyValue(key: string, value: string) {
    if (!navigator.clipboard) return;
    void navigator.clipboard.writeText(value).then(() => {
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 1800);
    });
  }

  const liveBillingHref =
    activeTab === "vouchers"
      ? "https://globalpath.net/globalpathbilling0/wifi_portal.php"
      : SITE.portalUrl;

  const fallbackRef = flow.stage === "fallback" ? flow.refCode : "";
  const whatsappSummary = `Hello Globalpath Billing — I want to pay ${activePriceLabel} for ${activeName}${
    accountRef.trim() ? ` (Account: ${accountRef.trim()})` : ""
  }${
    normalizedPhone
      ? ` via ${carrier?.label ?? "Mobile Money"} (${formatUgandaDisplay(
          normalizedPhone
        )})`
      : ""
  }${fallbackRef ? `. Ref: ${fallbackRef}` : ""}.`;

  return (
    <div className="space-y-8">
      {/* Quick Voucher & Account Utilities */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline-strong bg-card/35 px-4 py-3 sm:px-6">
        <div className="inline-flex rounded-full border border-hairline-strong bg-background/60 p-1">
          <button
            type="button"
            onClick={() => handleTabChange("monthly")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "monthly"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <CreditCard className="h-3.5 w-3.5" />
            <span>Monthly Internet Plans</span>
          </button>
          <button
            type="button"
            onClick={() => handleTabChange("vouchers")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "vouchers"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Wifi className="h-3.5 w-3.5" />
            <span>Wi-Fi Vouchers</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <a
            href="https://globalpath.net/globalpathbilling0/connect.php"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong bg-background/50 px-3.5 py-1.5 font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            <Wifi className="h-3.5 w-3.5 text-primary" />
            <span>Login to Wi-Fi</span>
          </a>
          <a
            href="https://globalpath.net/globalpathbilling0/see_voucher.php"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong bg-background/50 px-3.5 py-1.5 font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            <Ticket className="h-3.5 w-3.5 text-primary" />
            <span>My Voucher</span>
          </a>
          <a
            href={SITE.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong bg-background/50 px-3.5 py-1.5 font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5 text-primary" />
            <span>Subscription Portal</span>
          </a>
        </div>
      </div>

      {/* Main 2-Column Checkout Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Package Selector */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <div className="label text-primary">STEP 1 · CHOOSE A PACKAGE</div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              {activeTab === "monthly"
                ? "Select your monthly business plan"
                : "Select an instant Wi-Fi hotspot voucher"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {activeTab === "monthly"
                ? "Unlimited monthly data at flat UGX rates—matched to our published BRONZE through PLATINUM packages."
                : "Fast, unthrottled hotspot access—pay with MTN MoMo or Airtel Money and receive your voucher code on the spot."}
            </p>
          </div>

          {activeTab === "monthly" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {monthlyPlans.map((plan) => {
                const isSelected = plan.slug === selectedMonthlySlug;
                const dotCls = TIER_DOT_CLASSES[plan.tierDot] ?? "";

                return (
                  <button
                    key={plan.slug}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedMonthlySlug(plan.slug);
                      if (flow.stage !== "pending" && flow.stage !== "otp_required") {
                        resetCheckout();
                      }
                    }}
                    className={`relative text-left rounded-2xl border p-5 transition-all cursor-pointer flex flex-col gap-3 ${
                      isSelected
                        ? "border-primary bg-primary/10 shadow-[0_0_0_1px_hsl(var(--primary))]"
                        : "border-hairline-strong bg-card/45 hover:border-hairline-bright"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2">
                        {dotCls && (
                          <span
                            className={`inline-block h-3 w-3 rounded-full shrink-0 ${dotCls}`}
                          />
                        )}
                        <span className="text-base font-bold text-foreground">
                          {plan.name}
                        </span>
                      </span>
                      {plan.recommended && (
                        <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                          Recommended
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        UP TO
                      </span>
                      <span className="font-display text-3xl font-bold text-foreground">
                        {plan.speedLabel}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {plan.unitLabel}
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {plan.audience}
                    </p>

                    <div className="pt-2 mt-auto border-t border-hairline flex items-baseline justify-between gap-2">
                      <div>
                        <span className="text-lg font-bold text-primary">
                          {plan.priceLabel}
                        </span>
                        <span className="text-[11px] text-muted-foreground ml-1">
                          / month
                        </span>
                      </div>
                      <span
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full border text-[11px] ${
                          isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-hairline-strong text-transparent"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {WIFI_VOUCHER_PACKAGES.map((voucher) => {
                const isSelected = voucher.slug === selectedVoucherSlug;
                return (
                  <button
                    key={voucher.slug}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedVoucherSlug(voucher.slug);
                      if (flow.stage !== "pending" && flow.stage !== "otp_required") {
                        resetCheckout();
                      }
                    }}
                    className={`relative text-left rounded-2xl border p-5 transition-all cursor-pointer flex flex-col gap-3 ${
                      isSelected
                        ? "border-primary bg-primary/10 shadow-[0_0_0_1px_hsl(var(--primary))]"
                        : "border-hairline-strong bg-card/45 hover:border-hairline-bright"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 min-h-[22px]">
                      <span className="text-base font-bold text-foreground">
                        {voucher.name}
                      </span>
                      {voucher.badge && (
                        <span className="rounded-full bg-primary/20 border border-primary/40 px-2 py-0.5 text-[10px] font-semibold text-primary whitespace-nowrap">
                          {voucher.badge}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      <li className="flex items-center justify-between">
                        <span>Duration</span>
                        <strong className="text-foreground">
                          {voucher.validityLabel}
                        </strong>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>Data cap</span>
                        <strong className="text-foreground">
                          {voucher.dataCap}
                        </strong>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>Speed</span>
                        <strong className="text-foreground">
                          {voucher.speedLabel}
                        </strong>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>Access</span>
                        <strong className="text-foreground">
                          {voucher.deviceLimit}
                        </strong>
                      </li>
                    </ul>

                    <div className="pt-2 mt-auto border-t border-hairline flex items-center justify-between">
                      <span className="text-xl font-bold text-primary">
                        {voucher.priceLabel}
                      </span>
                      <span
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-hairline-strong text-transparent"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Reassurance & Direct Guidance */}
          <div className="rounded-2xl border border-hairline bg-card/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-xs">
                <p className="font-semibold text-foreground">
                  No hidden bundles or surprise throttling
                </p>
                <p className="text-muted-foreground">
                  Every Globalpath package runs unlimited data. Paid without receiving your voucher or receipt? Check{" "}
                  <a
                    href="https://globalpath.net/globalpathbilling0/see_voucher.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    My Voucher
                  </a>{" "}
                  or reach our 24/7 team directly.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Unified Eversend Mobile Money / Card Checkout */}
        <div className="lg:col-span-5 rounded-3xl border border-hairline-strong bg-card/55 p-6 sm:p-7 space-y-5 shadow-elevated">
          <div className="space-y-1">
            <div className="label text-primary">STEP 2 · COMPLETE PAYMENT</div>
            <h3 className="text-xl font-bold text-foreground">Order summary</h3>
          </div>

          {/* Selected Plan Recap */}
          <div className="rounded-2xl border border-hairline-strong bg-background/55 p-4 flex items-center justify-between gap-4">
            <div className="space-y-0.5 min-w-0">
              <div className="text-sm font-bold text-foreground truncate">
                {activeName}
              </div>
              <div className="text-xs text-muted-foreground leading-snug">
                {activeSpec}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-lg sm:text-xl font-bold text-primary">
                {activePriceLabel}
              </div>
              <div className="text-[11px] text-muted-foreground">
                {activeTab === "monthly" ? "per month" : "one-time"}
              </div>
            </div>
          </div>

          {flow.stage === "successful" ? (
            <div className="rounded-2xl border border-primary/50 bg-primary/10 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-foreground">
                    Payment confirmed!
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Paid {activePriceLabel} via {flow.carrier} · Ref{" "}
                    <span className="font-mono text-foreground">
                      {flow.transactionRef}
                    </span>
                  </p>
                </div>
              </div>

              {flow.voucher ? (
                <div className="rounded-xl border border-hairline-bright bg-background/70 p-4 space-y-3">
                  <div className="text-xs font-semibold text-primary uppercase tracking-wider">
                    Your Hotspot Access Credentials
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] text-muted-foreground">
                        Voucher Code / Username
                      </div>
                      <div className="font-mono text-lg font-bold text-foreground">
                        {flow.voucher.username}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue("user", flow.voucher!.username)}
                      className="inline-flex items-center gap-1 rounded-lg border border-hairline-bright px-2.5 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copiedField === "user" ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  {flow.voucher.password &&
                    flow.voucher.password !== flow.voucher.username && (
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-hairline">
                        <div>
                          <div className="text-[11px] text-muted-foreground">
                            Password
                          </div>
                          <div className="font-mono text-sm font-bold text-foreground">
                            {flow.voucher.password}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyValue("pass", flow.voucher!.password)}
                          className="inline-flex items-center gap-1 rounded-lg border border-hairline-bright px-2.5 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>{copiedField === "pass" ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                    )}
                </div>
              ) : flow.note ? (
                <p className="text-xs text-muted-foreground">{flow.note}</p>
              ) : (
                <p className="text-xs text-foreground-muted leading-relaxed">
                  Your monthly subscription payment for{" "}
                  <strong className="text-foreground">{flow.packageLabel}</strong>{" "}
                  has been logged in Globalpath billing. Keep reference{" "}
                  <span className="font-mono text-foreground">
                    {flow.transactionRef}
                  </span>
                  .
                </p>
              )}

              <div className="space-y-2">
                {flow.tab === "vouchers" && (
                  <a
                    href="https://globalpath.net/globalpathbilling0/connect.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 transition-colors"
                  >
                    <Wifi className="h-4 w-4" />
                    <span>Login to Wi-Fi Now</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={resetCheckout}
                  className="w-full text-center text-xs text-muted-foreground hover:text-foreground pt-1 cursor-pointer"
                >
                  Make another payment
                </button>
              </div>
            </div>
          ) : flow.stage === "otp_required" ? (
            <form
              onSubmit={handleOtpVerify}
              className="rounded-2xl border border-primary/45 bg-primary/10 p-5 space-y-4"
            >
              <div className="space-y-1">
                <div className="text-sm font-bold text-foreground">
                  Verify your {flow.carrier} number
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {flow.message} ({flow.msisdnDisplay})
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="eversend-otp"
                  className="text-xs font-medium text-foreground"
                >
                  One-time verification code ({flow.codeType.toUpperCase()})
                </label>
                <input
                  id="eversend-otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  value={otpPin}
                  onChange={(e) => {
                    setOtpPin(e.target.value);
                    if (otpError) setOtpError(null);
                  }}
                  placeholder="Enter code (e.g. 123456)"
                  className="w-full rounded-xl border border-hairline-bright bg-background/70 px-4 py-3 text-sm font-mono tracking-widest text-foreground placeholder:text-muted-foreground-dim focus:border-primary focus:outline-none"
                />
                {otpError && <p className="text-xs text-danger">{otpError}</p>}
              </div>

              <button
                type="submit"
                disabled={isBusy}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {isBusy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Mobile Money prompt…</span>
                  </>
                ) : (
                  <>
                    <span>Verify &amp; Trigger PIN Prompt</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1 border-t border-hairline">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void handleOtpResend("sms")}
                  className="text-primary hover:underline cursor-pointer disabled:opacity-50"
                >
                  Resend SMS code
                </button>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void handleOtpResend("whatsapp")}
                  className="text-primary hover:underline cursor-pointer disabled:opacity-50"
                >
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={resetCheckout}
                  className="text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : flow.stage === "pending" ? (
            <div className="rounded-2xl border border-primary/45 bg-primary/10 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <Loader2 className="h-5 w-5 text-primary shrink-0 mt-0.5 animate-spin" />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-foreground">
                    Approve the PIN prompt on your phone
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Check{" "}
                    <strong className="text-foreground">
                      {flow.msisdnDisplay}
                    </strong>{" "}
                    ({flow.carrier}) and enter your Mobile Money PIN to confirm{" "}
                    <strong className="text-foreground">{activePriceLabel}</strong>.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-hairline bg-background/55 px-3.5 py-2.5 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Reference</span>
                <span className="font-mono text-foreground">
                  {flow.transactionRef}
                </span>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => void checkStatusOnce(flow.transactionRef)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-hairline-bright px-5 py-2.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>
                    {pollCount >= MAX_AUTO_POLLS
                      ? "Check payment status now"
                      : "Waiting for confirmation… (Check now)"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={resetCheckout}
                  className="w-full text-center text-xs text-muted-foreground hover:text-foreground pt-1 cursor-pointer"
                >
                  Change number or package
                </button>
              </div>
            </div>
          ) : flow.stage === "failed" ? (
            <div className="rounded-2xl border border-danger/45 bg-danger/10 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-danger shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-foreground">
                    Payment could not complete
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {flow.reason}
                  </p>
                  {flow.transactionRef && (
                    <p className="text-[11px] font-mono text-muted-foreground">
                      Ref: {flow.transactionRef}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={resetCheckout}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 transition-colors cursor-pointer"
              >
                <span>Try again</span>
              </button>
            </div>
          ) : flow.stage === "fallback" ? (
            <div className="rounded-2xl border border-primary/45 bg-primary/10 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-foreground">
                    Payment details ready ({flow.refCode})
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {flow.notice}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={liveBillingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 transition-colors"
                >
                  <span>
                    {activeTab === "vouchers"
                      ? "Complete on Live Wi-Fi Portal"
                      : "Continue on Subscription Portal"}
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </a>

                <a
                  href={getWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-hairline-bright px-5 py-2.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  <MessageSquare className="h-4 w-4 text-primary" />
                  <span>Send payment reference on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={resetCheckout}
                  className="w-full text-center text-xs text-muted-foreground hover:text-foreground pt-1 cursor-pointer"
                >
                  Edit package or phone number
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Payment Method Selector */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-foreground block">
                  Payment method
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("momo")}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      paymentMethod === "momo"
                        ? "border-primary bg-primary/12 text-foreground"
                        : "border-hairline-strong bg-background/40 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <Smartphone className="h-3.5 w-3.5 text-primary" />
                      <span>Mobile Money</span>
                    </div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">
                      MTN MoMo &amp; Airtel
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      paymentMethod === "card"
                        ? "border-primary bg-primary/12 text-foreground"
                        : "border-hairline-strong bg-background/40 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <CreditCard className="h-3.5 w-3.5 text-primary" />
                      <span>Card / Bank</span>
                    </div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">
                      Visa, Mastercard &amp; EFT
                    </div>
                  </button>
                </div>
              </div>

              {paymentMethod === "momo" && (
                <>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="billing-phone"
                        className="text-xs font-medium text-foreground"
                      >
                        Mobile Money number*
                      </label>
                      {carrier ? (
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${carrier.badgeClass}`}
                        >
                          {carrier.label}
                        </span>
                      ) : (
                        <span className="text-[11px] text-muted-foreground">
                          MTN (077/078/076/079) · Airtel (070/075)
                        </span>
                      )}
                    </div>
                    <input
                      id="billing-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      value={phoneInput}
                      onChange={(e) => {
                        setPhoneInput(e.target.value);
                        if (phoneError) setPhoneError(null);
                      }}
                      placeholder="e.g. 0772 123 456"
                      className="w-full rounded-xl border border-hairline-bright bg-background/65 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground-dim focus:border-primary focus:outline-none"
                    />
                    {normalizedPhone && (
                      <p className="text-[11px] text-primary">
                        PIN prompt target: {formatUgandaDisplay(normalizedPhone)}
                      </p>
                    )}
                    {phoneError && (
                      <p className="text-xs text-danger">{phoneError}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="billing-email"
                      className="text-xs font-medium text-foreground"
                    >
                      Receipt email{" "}
                      <span className="text-muted-foreground font-normal">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="billing-email"
                      type="email"
                      autoComplete="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="accounts@yourcompany.co.ug"
                      className="w-full rounded-xl border border-hairline-bright bg-background/65 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground-dim focus:border-primary focus:outline-none"
                    />
                  </div>
                </>
              )}

              {activeTab === "monthly" && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="billing-account"
                    className="text-xs font-medium text-foreground"
                  >
                    Account name, ID, or organisation{" "}
                    <span className="text-muted-foreground font-normal">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="billing-account"
                    type="text"
                    value={accountRef}
                    onChange={(e) => setAccountRef(e.target.value)}
                    placeholder="e.g. Lira Clinic / GP-1042"
                    className="w-full rounded-xl border border-hairline-bright bg-background/65 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground-dim focus:border-primary focus:outline-none"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={isBusy}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/85 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {isBusy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending payment prompt…</span>
                  </>
                ) : (
                  <>
                    <span>
                      {paymentMethod === "momo"
                        ? `Pay via Eversend · ${activePriceLabel}`
                        : `Continue Card / Bank · ${activePriceLabel}`}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-muted-foreground leading-relaxed">
                Processed via Eversend Uganda Mobile Money · Need help? Call{" "}
                <a
                  href={SITE.offices.lira.telHref}
                  className="text-primary hover:underline font-mono"
                >
                  {SITE.offices.lira.phone}
                </a>{" "}
                or{" "}
                <a
                  href={getWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  WhatsApp 24/7
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Billing Support Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-hairline bg-card/30 p-5 flex items-start gap-3">
          <Smartphone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs">
            <div className="font-semibold text-foreground">
              1. Enter your phone &amp; tap pay
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Supports MTN MoMo and Airtel Money numbers without dropping leading zeros.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-hairline bg-card/30 p-5 flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs">
            <div className="font-semibold text-foreground">
              2. Verify &amp; approve MoMo PIN
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Complete OTP verification if prompted, then confirm the Mobile Money push on your phone—vouchers and receipts appear live.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-hairline bg-card/30 p-5 flex items-start gap-3">
          <HelpCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs">
            <div className="font-semibold text-foreground">
              3. Stuck? Direct 24/7 support
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Reach our local team on{" "}
              <a
                href={SITE.offices.lira.telHref}
                className="text-primary hover:underline"
              >
                <Phone className="inline h-3 w-3 mr-0.5" />
                {SITE.offices.lira.phone}
              </a>{" "}
              at any hour.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
