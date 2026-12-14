import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { INTERNET_PACKAGES } from "@/data/packages";
import { PageHeroBanner } from "@/components/SubpagePrimitives";

export const metadata: Metadata = {
  title: "Home internet",
  description:
    "For homes and home offices. The same network, priced for a household from UGX 180,000/month.",
};

export default function HomeInternetPage() {
  const householdPackages = INTERNET_PACKAGES.filter((p) =>
    ["bronze", "bronze-upgrade", "silver"].includes(p.slug)
  );

  return (
    <div className="flex flex-col">
      <PageHeroBanner
        kicker="FOR HOMES AND HOME OFFICES"
        title="The same network."
        accentTitle="Priced for a household."
        subtitle="Unlimited monthly internet without bundles or throttling, backed by a free site survey and 24/7 Ugandan support."
        image="/media/pages/home-internet.jpg"
        primaryCta={{ label: "Check coverage", href: "/coverage" }}
        secondaryCta={{
          label: "Order Bronze (UGX 180,000/mo)",
          href: "/contact?topic=sales&package=bronze",
        }}
      />

      <section className="py-20">
        <div className="container-page grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-hairline-strong bg-card/35 p-7 sm:p-8 space-y-5">
            <div className="label text-primary">WHAT YOU GET</div>
            <h2 className="text-2xl font-bold text-foreground">
              Built for uninterrupted home connectivity
            </h2>
            <ul className="space-y-3 text-sm text-foreground-muted">
              {[
                "Unlimited monthly data (no bundles or allowance)",
                "One flat monthly price",
                "Installation from UGX 150,000 (includes survey & setup)",
                "Router supplied and configured",
                "24/7 support from a Ugandan team",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-hairline-strong bg-card/35 p-7 sm:p-8 space-y-5">
            <div className="label text-primary">WHO IT SUITS</div>
            <h2 className="text-2xl font-bold text-foreground">
              Ideal household setups
            </h2>
            <ul className="space-y-3 text-sm text-foreground-muted">
              {[
                "Working from home with daily video calls",
                "Streaming on several devices at once",
                "Households where everyone is online in the evening",
                "Small home businesses or consultancies",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="seam" />

      <section className="py-20 bg-surface/40">
        <div className="container-page space-y-8">
          <div className="space-y-2">
            <div className="label text-primary">HOUSEHOLD PACKAGES</div>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Popular choices for homes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {householdPackages.map((pkg) => (
              <div
                key={pkg.slug}
                className="rounded-3xl border border-hairline-strong bg-card/40 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-foreground">
                    {pkg.name}
                  </h3>
                  <span className="font-mono text-sm text-primary">
                    {pkg.speedLabel} {pkg.unitLabel}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{pkg.audience}</p>
                <div className="text-2xl font-bold text-primary">
                  {pkg.priceLabel}{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    {pkg.billingPeriod}
                  </span>
                </div>
                <Link
                  href={`/contact?topic=sales&package=${pkg.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/85"
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
