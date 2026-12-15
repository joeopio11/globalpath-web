import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import {
  INSTALLATION_NOTE,
  INTERNET_PACKAGES,
  InternetPackage,
  PACKAGE_INCLUSIONS,
} from "@/data/packages";

function TierDot({ tier }: { tier: string }) {
  const colorMap: Record<string, string> = {
    bronze: "bg-gradient-to-br from-[#e2a77b] to-[#9b5e34]",
    silver: "bg-gradient-to-br from-[#f0f4f8] to-[#8ea3b4]",
    gold: "bg-gradient-to-br from-[#f8d774] to-[#c79124]",
    platinum: "bg-gradient-to-br from-[#b4f7fc] to-[#3bebf4]",
  };
  const cls = colorMap[tier];
  if (!cls) return null;
  return <span className={`inline-block h-3 w-3 rounded-full shrink-0 ${cls}`} />;
}

interface PackagesGridProps {
  packages?: InternetPackage[];
}

export function PackagesGrid({ packages = INTERNET_PACKAGES }: PackagesGridProps) {
  const gridColsClass =
    packages.length === 5
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5";

  return (
    <div className="space-y-8">
      <div className={`grid ${gridColsClass}`}>
        {packages.map((pkg) => {
          const isCustom = pkg.tierDot === "custom";
          const isRec = Boolean(pkg.recommended);

          return (
            <div
              key={pkg.slug}
              className={`relative flex flex-col items-center text-center rounded-2xl border p-5 transition-colors duration-200 ease-out sm:rounded-3xl sm:p-6 ${
                isCustom
                  ? "border-dashed border-hairline-bright bg-card/25"
                  : isRec
                  ? "bg-card/45 border-primary shadow-[0_0_0_1px_hsl(var(--primary))]"
                  : "border-hairline-strong bg-card/40 hover:border-hairline-bright"
              }`}
            >
              {isRec && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-[11px] font-semibold text-primary-foreground whitespace-nowrap">
                  Recommended
                </span>
              )}

              <div className="flex items-center justify-center gap-2">
                <TierDot tier={pkg.tierDot} />
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  {pkg.name}
                </h3>
              </div>
              <p className="mt-1 text-xs leading-4 text-muted-foreground min-h-[48px]">
                {pkg.audience}
              </p>

              <div className="mt-5 flex justify-center w-full">
                <div className="inline-grid grid-cols-[auto_auto] items-baseline justify-items-center gap-x-1.5 gap-y-0.5">
                  {pkg.unitLabel === "Mbps" ? (
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground leading-none">
                      UP TO
                    </span>
                  ) : (
                    <span className="h-[10px]" aria-hidden="true" />
                  )}
                  <span aria-hidden="true" />
                  <span
                    className={`font-display text-4xl sm:text-[42px] font-bold tracking-tight leading-none ${
                      isCustom ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {pkg.speedLabel}
                  </span>
                  <span className="text-sm text-muted-foreground justify-self-start">
                    {pkg.unitLabel}
                  </span>
                </div>
              </div>

              <div className="mt-3 min-h-[26px] flex justify-center">
                {isCustom && (
                  <span className="inline-block rounded-full border border-hairline-strong px-3 py-0.5 text-[11px] text-muted-foreground">
                    {pkg.type}
                  </span>
                )}
              </div>

              <div className="my-5 h-px w-full bg-hairline/10" />

              <div className="w-full">
                <div className="text-xl sm:text-[22px] font-bold text-primary">
                  {pkg.priceLabel}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {pkg.billingPeriod}
                </div>
              </div>

              <div className="mt-auto w-full pt-6">
                <Link
                  href={
                    isCustom
                      ? "/contact?topic=enterprise"
                      : `/contact?topic=sales&package=${pkg.slug}`
                  }
                  className={`w-full inline-flex items-center justify-center rounded-full px-4 py-2.5 text-xs sm:text-[13.5px] font-semibold transition-colors ${
                    isRec
                      ? "bg-primary text-primary-foreground hover:bg-primary/85"
                      : "border border-hairline-bright text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {pkg.ctaLabel}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Included strip + Installation note */}
      <div className="space-y-3 text-center pt-2">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13px] text-foreground-muted">
          {PACKAGE_INCLUSIONS.map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>{item}</span>
            </span>
          ))}
        </div>
        <p className="text-xs text-muted-foreground max-w-3xl mx-auto">
          {INSTALLATION_NOTE}
        </p>
      </div>
    </div>
  );
}
