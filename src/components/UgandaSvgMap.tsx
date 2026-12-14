"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { ACTIVE_BRANCHES } from "@/data/coverage";

interface UgandaSvgMapProps {
  initialBranchSlug?: string;
}

export function UgandaSvgMap({ initialBranchSlug = "lira" }: UgandaSvgMapProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(initialBranchSlug);

  const selectedBranch = useMemo(
    () =>
      ACTIVE_BRANCHES.find((b) => b.slug === selectedSlug) ??
      ACTIVE_BRANCHES.find((b) => b.slug === "lira")!,
    [selectedSlug]
  );

  const northern = ACTIVE_BRANCHES.filter((b) => b.region === "Northern");
  const eastern = ACTIVE_BRANCHES.filter((b) => b.region === "Eastern");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Exact 600x615 SVG Map Container */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-surface to-card">
          <svg
            viewBox="0 0 600 615"
            className="relative h-auto w-full select-none"
            aria-label="Map of Uganda showing the 11 Globalpath Telecom branch locations. Other districts are coming soon."
            role="img"
          >
            <defs>
              <linearGradient id="coverage-map-land" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="hsl(206 70% 24%)" />
                <stop offset="100%" stopColor="hsl(206 79% 17%)" />
              </linearGradient>
              <clipPath id="coverage-map-clip">
                <path d="M180 62 L245 44 L315 50 L378 58 L442 52 L486 84 L512 138 L508 188 L528 236 L538 288 L520 338 L536 374 L510 418 L484 440 L446 446 L410 462 L366 470 L324 486 L284 504 L248 542 L214 576 L168 588 L122 580 L88 556 L82 518 L98 484 L110 442 L102 394 L126 352 L152 318 L142 268 L130 218 L124 164 L138 108 Z" />
              </clipPath>
            </defs>

            {/* Neighboring Country Labels */}
            <text x="278" y="30" fill="hsl(var(--muted-foreground-dim))" fontSize="11" letterSpacing="3">
              SOUTH SUDAN
            </text>
            <text x="28" y="290" fill="hsl(var(--muted-foreground-dim))" fontSize="11" letterSpacing="3" transform="rotate(-90 28 290)">
              DR CONGO
            </text>
            <text x="554" y="280" fill="hsl(var(--muted-foreground-dim))" fontSize="11" letterSpacing="3" transform="rotate(90 554 280)">
              KENYA
            </text>
            <text x="275" y="604" fill="hsl(var(--muted-foreground-dim))" fontSize="11" letterSpacing="3">
              TANZANIA
            </text>

            {/* Uganda Landmass */}
            <path
              d="M180 62 L245 44 L315 50 L378 58 L442 52 L486 84 L512 138 L508 188 L528 236 L538 288 L520 338 L536 374 L510 418 L484 440 L446 446 L410 462 L366 470 L324 486 L284 504 L248 542 L214 576 L168 588 L122 580 L88 556 L82 518 L98 484 L110 442 L102 394 L126 352 L152 318 L142 268 L130 218 L124 164 L138 108 Z"
              fill="url(#coverage-map-land)"
              stroke="hsl(var(--primary))"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Lakes clipped inside Uganda */}
            <g clipPath="url(#coverage-map-clip)">
              {/* Lake Albert */}
              <path
                d="M138 288 C154 258 186 232 210 216 C214 238 192 276 164 306 Z"
                fill="hsl(var(--background))"
                stroke="hsl(var(--primary))"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
              {/* Lake Kyoga */}
              <path
                d="M320 296 C356 282 398 282 424 298 C402 320 356 326 316 312 Z"
                fill="hsl(var(--background))"
                stroke="hsl(var(--primary))"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
              {/* Lake Victoria */}
              <path
                d="M260 492 C312 462 394 440 478 426 L496 498 L430 546 L306 552 Z"
                fill="hsl(var(--background))"
                stroke="hsl(var(--primary))"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
            </g>

            <text x="150" y="274" fill="hsl(var(--muted-foreground))" fontSize="10" fontStyle="italic">
              Lake Albert
            </text>
            <text x="348" y="304" fill="hsl(var(--muted-foreground))" fontSize="10" fontStyle="italic">
              Lake Kyoga
            </text>
            <text x="344" y="486" fill="hsl(var(--muted-foreground))" fontSize="10" fontStyle="italic">
              Lake Victoria
            </text>

            {/* Kampala reference marker */}
            <g transform="translate(322, 424)">
              <circle r="4" fill="hsl(var(--muted-foreground))" fillOpacity="0.4" />
              <text x="-18" y="16" fill="hsl(var(--muted-foreground))" fontSize="11">
                Kampala
              </text>
            </g>

            {/* 11 Interactive Branch Pins */}
            {ACTIVE_BRANCHES.map((branch) => {
              const active = branch.slug === selectedBranch.slug;
              const isHQ =
                branch.role === "Head office" || branch.role === "Regional office";
              const pinColor = isHQ ? "hsl(var(--primary))" : "hsl(var(--success))";

              let dx = 10;
              let dy = 4;
              let anchor: "start" | "end" = "start";
              if (branch.slug === "apac" || branch.slug === "gulu" || branch.slug === "arua" || branch.slug === "jinja") {
                dx = -10;
                anchor = "end";
              }
              if (branch.slug === "kumi") {
                dy = -4;
              }

              return (
                <g
                  key={branch.slug}
                  transform={`translate(${branch.svgX}, ${branch.svgY})`}
                  onClick={() => setSelectedSlug(branch.slug)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${branch.name} (${branch.district})`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedSlug(branch.slug);
                    }
                  }}
                  className="cursor-pointer focus:outline-none [&:focus-visible>circle:last-of-type]:stroke-foreground"
                >
                  {active && (
                    <circle
                      r="16"
                      fill="none"
                      stroke={pinColor}
                      strokeWidth="1.5"
                      strokeOpacity="0.7"
                    />
                  )}
                  <circle r={active ? "11" : "8"} fill={pinColor} fillOpacity="0.22" />
                  <circle
                    r={active ? "6" : "4.5"}
                    fill={pinColor}
                    stroke="hsl(var(--background))"
                    strokeWidth="1.5"
                  />
                  <text
                    x={dx}
                    y={dy}
                    textAnchor={anchor}
                    className="fill-foreground text-[16px] sm:text-[12px]"
                    fontWeight={active ? "700" : "500"}
                  >
                    {branch.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground px-1">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
            <span>Head &amp; regional offices (Lira, Gulu)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-success" />
            <span>Active branches (9)</span>
          </span>
        </div>
      </div>

      {/* Right: Branch Card + Northern / Eastern Lists */}
      <div className="lg:col-span-5 space-y-5">
        <div className="rounded-3xl border border-primary/50 bg-card/60 p-6 space-y-4 shadow-elevated">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                <CheckCircle2 className="h-3 w-3" />
                <span>{selectedBranch.role} · Available</span>
              </span>
              <h3 className="text-2xl font-bold text-foreground mt-2">
                {selectedBranch.name}
              </h3>
              <p className="text-xs text-muted-foreground">
                {selectedBranch.district} · {selectedBranch.region} Region
              </p>
            </div>
          </div>

          <p className="text-sm text-foreground-muted leading-relaxed">
            {selectedBranch.note}
          </p>

          {(selectedBranch.officeAddress || selectedBranch.phone) && (
            <div className="rounded-2xl border border-hairline bg-background/45 p-3.5 space-y-1.5 text-xs">
              {selectedBranch.officeAddress && (
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                  <span>{selectedBranch.officeAddress}</span>
                </div>
              )}
              {selectedBranch.phone && (
                <div className="flex items-center gap-2 text-primary font-mono">
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <a href={`tel:${selectedBranch.phone.replace(/\s+/g, "")}`}>
                    {selectedBranch.phone}
                  </a>
                </div>
              )}
            </div>
          )}

          <Link
            href={`/contact?topic=sales&area=${selectedBranch.slug}`}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground hover:bg-primary/85 transition-colors"
          >
            <span>Book a free survey in {selectedBranch.name}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Clickable Branch Selectors */}
        <div className="rounded-3xl border border-hairline-strong bg-card/35 p-5 space-y-4">
          <div className="space-y-2">
            <div className="label text-primary">EASTERN REGION (5)</div>
            <div className="flex flex-wrap gap-1.5">
              {eastern.map((b) => (
                <button
                  key={b.slug}
                  type="button"
                  onClick={() => setSelectedSlug(b.slug)}
                  className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                    b.slug === selectedBranch.slug
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-hairline-strong bg-background/40 text-foreground-muted hover:border-primary"
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="label text-primary">NORTHERN REGION (6)</div>
            <div className="flex flex-wrap gap-1.5">
              {northern.map((b) => (
                <button
                  key={b.slug}
                  type="button"
                  onClick={() => setSelectedSlug(b.slug)}
                  className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                    b.slug === selectedBranch.slug
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-hairline-strong bg-background/40 text-foreground-muted hover:border-primary"
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
