import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { INTERNET_PACKAGES, type InternetPackage } from "@/data/packages";
import { PackagesGrid } from "@/components/PackagesGrid";
import { PageHeroBanner } from "@/components/SubpagePrimitives";

const REMOVED_ON_PACKAGES_PAGE = new Set(["bronze", "bronze-upgrade", "gold"]);

const PACKAGES_PAGE_LABELS: Record<
  string,
  Pick<InternetPackage, "slug" | "name" | "tierDot" | "ctaLabel">
> = {
  silver: {
    slug: "bronze",
    name: "BRONZE",
    tierDot: "bronze",
    ctaLabel: "Order Bronze",
  },
  "silver-upgrade": {
    slug: "silver",
    name: "SILVER",
    tierDot: "silver",
    ctaLabel: "Order Silver",
  },
  "gold-upgrade": {
    slug: "gold",
    name: "GOLD",
    tierDot: "gold",
    ctaLabel: "Order Gold",
  },
  platinum: {
    slug: "platinum",
    name: "PLATINUM",
    tierDot: "platinum",
    ctaLabel: "Order Platinum",
  },
  custom: {
    slug: "custom",
    name: "CUSTOM",
    tierDot: "custom",
    ctaLabel: "Get a quote",
  },
};

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Unlimited data, one flat price in Uganda. BRONZE to PLATINUM and CUSTOM packages.",
};

export default function PackagesPage() {
  const displayedPackages = INTERNET_PACKAGES.filter(
    (pkg) => !REMOVED_ON_PACKAGES_PAGE.has(pkg.slug)
  ).map((pkg) => ({
    ...pkg,
    ...PACKAGES_PAGE_LABELS[pkg.slug],
  }));

  return (
    <div className="flex flex-col">
      <PageHeroBanner
        kicker="INTERNET PACKAGES"
        title="Unlimited data."
        accentTitle="Quality connection."
        afterAccentTitle="Built for businesses."
        subtitle="Published packages from BRONZE (25 Mbps) to PLATINUM (100 Mbps), plus CUSTOM for bespoke requirements."
        image="/media/pages/packages.jpg"
        primaryCta={{ label: "Check your location first", href: "/coverage" }}
        secondaryCta={{ label: "Enterprise enquiry", href: "/contact?topic=enterprise" }}
      />

      <section className="py-20 bg-surface/40">
        <div className="container-page">
          <PackagesGrid packages={displayedPackages} />
        </div>
      </section>

      <div className="seam" />

      {/* Side-by-Side Table */}
      <section className="py-20">
        <div className="container-page space-y-8">
          <div className="space-y-2">
            <div className="label text-primary">COMPARE PACKAGES</div>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Side-by-side comparison
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-hairline-strong bg-card/35">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-background/50 text-xs font-mono uppercase tracking-wider text-primary">
                  <th className="py-4 px-5">Package</th>
                  <th className="py-4 px-5">Speed</th>
                  <th className="py-4 px-5">Type</th>
                  <th className="py-4 px-5">Monthly Price</th>
                  <th className="py-4 px-5">Best For</th>
                  <th className="py-4 px-5 text-right">Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {displayedPackages.map((pkg) => (
                  <tr key={pkg.slug} className="hover:bg-card/45 transition-colors">
                    <td className="py-4 px-5 font-bold text-foreground whitespace-nowrap">
                      {pkg.name}
                    </td>
                    <td className="py-4 px-5 font-mono text-foreground whitespace-nowrap">
                      {pkg.speedLabel} {pkg.unitLabel}
                    </td>
                    <td className="py-4 px-5 text-muted-foreground whitespace-nowrap">
                      {pkg.type}
                    </td>
                    <td className="py-4 px-5 font-bold text-primary whitespace-nowrap">
                      {pkg.priceLabel}
                    </td>
                    <td className="py-4 px-5 text-muted-foreground min-w-[220px]">
                      {pkg.audience}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <Link
                        href={
                          pkg.tierDot === "custom"
                            ? "/contact?topic=enterprise"
                            : `/contact?topic=sales&package=${pkg.slug}`
                        }
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        {pkg.ctaLabel} →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* Beyond the Packages + Four Promises */}
      <section className="py-20 bg-surface/40">
        <div className="container-page space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="label text-primary">BEYOND THE PACKAGES</div>
              <h2 className="font-display text-3xl font-bold text-foreground">
                Enterprise &amp; custom capacity
              </h2>
              <p className="text-sm text-muted-foreground">
                Dedicated bandwidth from 10 Mbps up to 100 Mbps, Custom Speed,
                multi-site connectivity and custom network design.
              </p>
            </div>
            <Link
              href="/contact?topic=enterprise"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 shrink-0"
            >
              <span>Request an enterprise proposal</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "Unlimited monthly data",
                desc: "No bundles, no allowance, no throttling threshold.",
              },
              {
                title: "One flat monthly price",
                desc: "Published openly in Ugandan shillings.",
              },
              {
                title: "Site survey before installation",
                desc: "Free engineering check before you commit.",
              },
              {
                title: "Local 24/7 Ugandan support",
                desc: "Answered directly by engineers in Lira and Gulu.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-hairline-strong bg-card/35 p-6 space-y-2"
              >
                <div className="flex items-center gap-2 font-bold text-foreground">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>{item.title}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-hairline-strong bg-card/35 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 relative min-h-[220px] h-full">
              <Image
                src="/media/support.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 space-y-3">
              <div className="label text-primary">NEED ADVICE?</div>
              <h3 className="text-2xl font-bold text-foreground">
                Not sure which speed fits your site?
              </h3>
              <p className="text-sm text-muted-foreground">
                Read our sizing guide or book a free engineering site survey.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/resources/sizing-your-connection"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline-bright px-5 py-2.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                >
                  <span>Read sizing guide</span>
                </Link>
                <Link
                  href="/contact?topic=sales"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground"
                >
                  <span>Book a free survey</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
