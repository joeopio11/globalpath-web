import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { ACTIVE_BRANCHES, UPCOMING_DISTRICTS_BY_REGION } from "@/data/coverage";
import { SITE } from "@/data/site";
import { CoverageCombobox } from "@/components/CoverageCombobox";
import { UgandaSvgMap } from "@/components/UgandaSvgMap";

export const metadata: Metadata = {
  title: "Coverage",
  description:
    "Service is available today from 11 branches across eastern and northern Uganda, from Jinja to Arua, and more districts are coming soon.",
};

async function MapWithQuery({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ branch?: string }>;
}) {
  const params = await searchParamsPromise;
  const valid = ACTIVE_BRANCHES.some((b) => b.slug === params.branch);
  return (
    <UgandaSvgMap
      initialBranchSlug={valid ? params.branch : undefined}
    />
  );
}

export default function CoveragePage({
  searchParams,
}: {
  searchParams: Promise<{ branch?: string }>;
}) {
  const totalUpcoming = Object.values(UPCOMING_DISTRICTS_BY_REGION).reduce(
    (sum, list) => sum + list.length,
    0
  );

  return (
    <div className="flex flex-col">
      <section className="border-b border-hairline pt-36 pb-14 sm:pt-44">
        <div className="container-page space-y-6">
          <div className="label text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              HOME
            </Link>{" "}
            / COVERAGE
          </div>

          <div className="max-w-3xl space-y-4">
            <div className="label text-primary">COVERAGE</div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.03]">
              Find out in seconds whether we can reach you.
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Service is available today from 11 branches across eastern and
              northern Uganda, from Jinja to Arua, and more districts are coming
              soon. Search your town below.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {[
              { value: "11", label: "Branch locations" },
              { value: "2", label: "Head and regional offices" },
              { value: "2", label: "Regions served today" },
              { value: String(totalUpcoming), label: "Districts coming soon" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-hairline-strong bg-card/40 px-5 py-4 flex items-baseline gap-3"
              >
                <span className="text-3xl font-bold text-primary">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="container-page flex flex-col gap-10">
          <CoverageCombobox />

          <Suspense
            fallback={
              <div className="h-[520px] rounded-3xl border border-hairline bg-card/30 animate-pulse" />
            }
          >
            <MapWithQuery searchParamsPromise={searchParams} />
          </Suspense>
        </div>
      </section>

      <div className="seam" />

      <section className="py-16 bg-surface/40">
        <div className="container-page flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact?topic=sales"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85"
          >
            <span>Book a free survey</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 rounded-full border border-hairline-bright px-6 py-3 text-sm font-semibold text-foreground hover:border-primary hover:text-primary"
          >
            <span>See packages</span>
          </Link>
          <a
            href={SITE.offices.lira.telHref}
            className="inline-flex items-center gap-2 rounded-full border border-hairline-bright px-6 py-3 text-sm font-semibold text-primary hover:border-primary"
          >
            <Phone className="h-4 w-4" />
            <span>Call sales: {SITE.offices.lira.phone}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
