"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { UPCOMING_DISTRICTS_BY_REGION } from "@/data/coverage";

export function DistrictExpansionAccordion() {
  const [open, setOpen] = useState(false);

  const regions = Object.entries(UPCOMING_DISTRICTS_BY_REGION) as Array<
    [keyof typeof UPCOMING_DISTRICTS_BY_REGION, string[]]
  >;
  const total = regions.reduce((sum, [, list]) => sum + list.length, 0);

  return (
    <div className="rounded-3xl border border-hairline-strong bg-card/40 p-6 sm:p-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="label text-primary">COMING SOON ACROSS UGANDA</div>
          <h3 className="text-2xl font-bold text-foreground mt-1">
            Other {total} districts of Uganda
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Register your location so our network expansion team contacts you as
            coverage reaches your district.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline-bright px-5 py-2.5 text-xs sm:text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors shrink-0 cursor-pointer"
        >
          <span>See all districts coming soon</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {open && (
        <div className="pt-5 border-t border-hairline grid grid-cols-1 md:grid-cols-2 gap-6">
          {regions.map(([region, districts]) => (
            <div
              key={region}
              className="rounded-2xl border border-hairline bg-background/45 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-foreground">
                  {region} ({districts.length})
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {districts.map((district) => (
                  <Link
                    key={district}
                    href={`/contact?topic=coverage&area=${encodeURIComponent(
                      district.toLowerCase().replace(/[^a-z0-9]+/g, "-")
                    )}`}
                    className="rounded-full border border-hairline px-2.5 py-1 text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    {district}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="pt-2 border-t border-hairline flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-muted-foreground">
          Want service in an upcoming district? Register your interest.
        </span>
        <Link
          href="/contact?topic=coverage"
          className="inline-flex items-center gap-1 font-semibold text-primary link-underline"
        >
          <span>Register your interest</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
