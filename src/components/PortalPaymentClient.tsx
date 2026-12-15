"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  HelpCircle,
  MessageSquare,
  Phone,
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

interface CarrierInfo {
  label: string;
  badgeClass: string;
}

const TIER_DOT_CLASSES: Record<string, string> = {
  bronze: "bg-gradient-to-br from-[#e2a77b] to-[#9b5e34]",
  silver: "bg-gradient-to-br from-[#f0f4f8] to-[#8ea3b4]",
  gold: "bg-gradient-to-br from-[#f8d774] to-[#c79124]",
  platinum: "bg-gradient-to-br from-[#b4f7fc] to-[#3bebf4]",
};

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

  if (["077", "078", "076"].includes(localPrefix)) {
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

export function PortalPaymentClient() {
  const monthlyPlans = useMemo(() => getBusinessPackages(false), []);
  const [activeTab, setActiveTab] = useState<BillingTab>("monthly");
  const [selectedMonthlySlug, setSelectedMonthlySlug] = useState("silver");
  const [selectedVoucherSlug, setSelectedVoucherSlug] = useState("24-hours");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("momo");
  const [phoneInput, setPhoneInput] = useState("");
  const [accountRef, setAccountRef] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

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

  const carrier = detectCarrier(phoneInput);
  const normalizedPhone = normalizeUgandaPhone(phoneInput);

  function handleTabChange(next: BillingTab) {
    setActiveTab(next);
    setSubmittedRef(null);
    setPhoneError(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (paymentMethod === "card") {
      setSubmittedRef(
        `GP-${activeTab === "monthly" ? selectedMonthly.slug.toUpperCase() : selectedVoucher.slug.toUpperCase()}-CARD`
      );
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
    const code =
      activeTab === "monthly"
        ? selectedMonthly.slug.toUpperCase()
        : selectedVoucher.slug.toUpperCase();
    setSubmittedRef(`GP-${code}-${valid.slice(-4)}`);
  }

  const liveBillingHref =
    activeTab === "vouchers"
      ? "https://globalpath.net/globalpathbilling0/wifi_portal.php"
      : SITE.portalUrl;

  const whatsappSummary = `Hello Globalpath Billing — I want to pay ${activePriceLabel} for ${activeName}${
    accountRef.trim() ? ` (Account: ${accountRef.trim()})` : ""
  }${
    normalizedPhone
      ? ` via ${carrier?.label ?? "Mobile Money"} (${formatUgandaDisplay(
          normalizedPhone
        )})`
      : ""
  }${submittedRef ? `. Ref: ${submittedRef}` : ""}.`;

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
                : "Fast, unthrottled hotspot access—receive your voucher code by SMS and connect on the spot."}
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
                      setSubmittedRef(null);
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
                      setSubmittedRef(null);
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

        {/* Right: Single Unified Payment Checkout */}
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

          {submittedRef ? (
            <div className="rounded-2xl border border-primary/45 bg-primary/10 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-foreground">
                    Payment details ready ({submittedRef})
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {paymentMethod === "momo" && normalizedPhone
                      ? `Prepared for ${carrier?.label ?? "Mobile Money"} prompt on ${formatUgandaDisplay(
                          normalizedPhone
                        )} for ${activeName} (${activePriceLabel}).`
                      : `Prepared for card or bank checkout for ${activeName} (${activePriceLabel}).`}
                  </p>
                </div>
              </div>

              <ol className="space-y-2 text-xs text-foreground-muted border-y border-hairline py-3">
                <li>
                  <strong className="text-foreground">1.</strong>{" "}
                  {paymentMethod === "momo"
                    ? "Open our live billing portal below or confirm with WhatsApp billing to trigger your PIN prompt."
                    : "Sign in on the live subscription portal below to pay by Visa / Mastercard or request bank details."}
                </li>
                <li>
                  <strong className="text-foreground">2.</strong>{" "}
                  {activeTab === "vouchers"
                    ? "Approve the transaction with your Mobile Money PIN to unlock your instant Wi-Fi voucher."
                    : "Approve the prompt or EFT transfer and keep your SMS transaction reference."}
                </li>
                <li>
                  <strong className="text-foreground">3.</strong>{" "}
                  {activeTab === "vouchers"
                    ? "Log in on the hotspot or recover lost codes any time via My Voucher."
                    : "Your link renews automatically; finance receipts are emailed immediately."}
                </li>
              </ol>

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
                  onClick={() => setSubmittedRef(null)}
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
                        MTN (077/078/076) · Airtel (070/075)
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
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/85 transition-colors cursor-pointer"
              >
                <span>
                  {paymentMethod === "momo"
                    ? `Initiate Payment · ${activePriceLabel}`
                    : `Continue Card / Bank · ${activePriceLabel}`}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="text-[11px] text-center text-muted-foreground leading-relaxed">
                Need help right away? Call{" "}
                <a
                  href={SITE.offices.lira.telHref}
                  className="text-primary hover:underline font-mono"
                >
                  {SITE.offices.lira.phone}
                </a>{" "}
                or chat on{" "}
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
              2. Approve Mobile Money PIN
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Confirm the instant USSD prompt on your handset—vouchers and receipts issue right away.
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
