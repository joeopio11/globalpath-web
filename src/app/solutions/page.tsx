import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SOLUTIONS, WHY_GLOBALPATH_PILLARS } from "@/data/solutions";
import { SITE } from "@/data/site";
import { PageHeroBanner, SolutionIcon } from "@/components/SubpagePrimitives";

export const metadata: Metadata = {
  title: "What we do",
  description:
    "Six connectivity and network services from one accountable Ugandan team.",
};

export default function SolutionsPage() {
  return (
    <div className="flex flex-col">
      <PageHeroBanner
        kicker="WHAT WE DO"
        title="More than internet."
        accentTitle="Complete connectivity."
        subtitle="Six services, one accountable team. We design, deploy and support the connectivity your organisation runs on — and because we deliver the whole stack, there is no boundary for a fault to hide behind."
        image="/media/pages/solutions.jpg"
        primaryCta={{ label: "Request a free survey", href: "/contact?topic=sales" }}
        secondaryCta={{ label: "See packages and pricing", href: "/packages" }}
      />

      <section className="py-20">
        <div className="container-page grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS.map((sol) => (
            <Link
              key={sol.slug}
              href={`/solutions/${sol.slug}`}
              className="group rounded-3xl border border-hairline-strong bg-card/35 overflow-hidden flex flex-col hover:border-primary/60 transition-colors"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={sol.pageImage}
                  alt=""
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/35 to-transparent" />
                <span className="absolute bottom-3 left-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <SolutionIcon name={sol.iconName} className="h-4 w-4" />
                </span>
              </div>

              <div className="p-6 pt-4 flex-1 flex flex-col">
                <div className="label text-primary">{sol.kicker}</div>
                <h2 className="text-xl font-bold text-foreground mt-1.5">
                  {sol.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                  {sol.description}
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-foreground-muted">
                  {sol.included.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  <span>Explore {sol.title.toLowerCase()}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="seam" />

      <section className="bg-surface/50 py-20">
        <div className="container-page space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="label">HOW WE DELIVER</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Survey first.{" "}
              <span className="text-primary">Then a straight answer.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {SITE.deliverySteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-hairline-strong bg-card/40 p-5 space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-mono text-primary">
                  <span>{step.code}</span>
                  <span>{step.timing}</span>
                </div>
                <h3 className="text-base font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="seam" />

      <section className="py-20">
        <div className="container-page space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="label">WHY GLOBALPATH</div>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Six reasons organisations stay with us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_GLOBALPATH_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-hairline-strong bg-card/35 p-6 space-y-3"
              >
                <span className="inline-block rounded-full bg-primary/15 px-3 py-0.5 text-[11px] font-medium text-primary">
                  {pillar.badge}
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
