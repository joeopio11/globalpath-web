import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Globe,
  Headset,
  HelpCircle,
  Infinity as InfinityIcon,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { CoverageCombobox } from "@/components/CoverageCombobox";
import { PackagesExperience } from "@/components/PackagesExperience";
import { ClientLogoWall } from "@/components/ClientLogoWall";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. INTERNET PACKAGES LANDING SHOWCASE */}
      <PackagesExperience />

      <div className="seam" />

      {/* 2. VALUE PILLARS */}
      <section className="py-16 sm:py-20">
        <div className="container-page space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="label text-primary">WORLD-CLASS BUSINESS INTERNET</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Global-standard internet.{" "}
              <span className="text-primary">Built for Uganda.</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Consistent, high-quality connectivity designed to international
              standards—backed by rapid local maintenance so Ugandan businesses
              can compete anywhere.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-hairline divide-y sm:divide-y-0 sm:divide-x divide-hairline">
            {SITE.metrics.map((m) => (
              <div key={m.label} className="p-6 sm:p-8 space-y-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/12 text-primary">
                  {m.icon === "globe" && <Globe className="h-4 w-4" />}
                  {m.icon === "infinity" && <InfinityIcon className="h-4 w-4" />}
                  {m.icon === "headset" && <Headset className="h-4 w-4" />}
                  {m.icon === "map-pin" && <MapPin className="h-4 w-4" />}
                </span>
                <div className="space-y-1.5">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-foreground">
                    {m.value}
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {m.label}
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {m.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* 3. TRUSTED ORGANISATIONS */}
      <section className="py-16 sm:py-20 bg-surface/35">
        <div className="container-page space-y-8">
          <div className="text-center label">
            TRUSTED BY ORGANISATIONS ACROSS UGANDA
          </div>
          <ClientLogoWall />
        </div>
      </section>

      <div className="seam" />

      {/* 4. GETTING CONNECTED — 5-STEP TIMELINE */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="container-page space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="label">GETTING CONNECTED</div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              A free survey
              <br />
              <span className="text-primary">before any commitment.</span>
            </h2>
            <div className="h-0.5 w-10 bg-primary mx-auto rounded-full" />
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              An engineer visits, confirms what is achievable at your premises,
              and we quote from what they saw. If we cannot deliver a good
              service there, we say so.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {SITE.deliverySteps.map((step, index) => (
              <div
                key={step.step}
                className="relative flex flex-col items-center text-center space-y-3"
              >
                {index < SITE.deliverySteps.length - 1 && (
                  <ChevronRight className="hidden lg:block absolute -right-4 top-6 h-4 w-4 text-muted-foreground-dim" />
                )}

                <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-card/40 text-primary">
                  <span className="font-mono text-xs font-semibold">
                    {step.code}
                  </span>
                  <span className="absolute -top-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {step.step}
                  </span>
                </div>

                <div className="label">STEP {step.step}</div>
                <h3 className="text-base font-bold text-foreground">
                  {step.title}
                </h3>
                <span className="inline-block rounded-full bg-primary/15 px-3 py-0.5 text-[11px] font-medium text-primary">
                  {step.timing}
                </span>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* 5. COVERAGE BANNER */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0">
          <Image
            src="/media/coverage.jpg"
            alt=""
            fill
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/65" />
        </div>

        <div className="container-page relative z-10">
          <div className="max-w-xl space-y-5">
            <div className="label">COVERAGE</div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold leading-[1.02] text-foreground">
              11 branches today.
              <br />
              <span className="text-primary">
                More districts coming soon.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Service is available in Jinja, Iganga, Mbale, Kumi, Soroti, Apac,
              Lira, Kitgum, Gulu, Adjumani and Arua.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/coverage"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 transition-colors"
              >
                <span>Check your location</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-hairline-bright px-6 py-3 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <span>Project work</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* 6. TALK TO OUR TEAM */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="rounded-3xl border border-hairline-strong bg-card/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px]">
              <Image
                src="/media/team-contact.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
              <div>
                <div className="label mb-2">TALK TO OUR TEAM</div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
                  Let&apos;s get you connected.
                </h2>
                <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-xl">
                  People in Lira, Gulu, and Jinja who know the network,
                  reachable 24/7. Call, message or email — whichever suits you.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-muted-foreground">Lira office</div>
                  <a
                    href={SITE.offices.lira.telHref}
                    className="text-lg sm:text-xl font-bold text-primary hover:underline mt-0.5 inline-block"
                  >
                    {SITE.offices.lira.phone}
                  </a>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Gulu office</div>
                  <a
                    href={SITE.offices.gulu.telHref}
                    className="text-lg sm:text-xl font-bold text-primary hover:underline mt-0.5 inline-block"
                  >
                    {SITE.offices.gulu.phone}
                  </a>
                </div>
              </div>

              <div className="text-sm text-foreground-muted">
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {SITE.email}
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <a
                  href={getWhatsAppUrl(
                    "Hello Globalpath — I would like to talk to your team."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-hairline-strong bg-background/30 py-4 px-3 text-xs font-medium text-foreground hover:border-primary transition-colors"
                >
                  <MessageSquare className="h-4 w-4 text-primary" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={SITE.offices.lira.telHref}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-hairline-strong bg-background/30 py-4 px-3 text-xs font-medium text-foreground hover:border-primary transition-colors"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  <span>Call us</span>
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-hairline-strong bg-background/30 py-4 px-3 text-xs font-medium text-foreground hover:border-primary transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span>Email</span>
                </a>
                <Link
                  href="/support"
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-hairline-strong bg-background/30 py-4 px-3 text-xs font-medium text-foreground hover:border-primary transition-colors"
                >
                  <HelpCircle className="h-4 w-4 text-primary" />
                  <span>Help centre</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* 7. QUESTIONS */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
              <div className="label">QUESTIONS</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
                Asked most often.
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Straight answers about unlimited usage, shared vs. dedicated
                capacity, installation and coverage.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion variant="home" />
            </div>
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* 8. PRE-FOOTER COVERAGE CTA */}
      <section className="py-20 sm:py-28">
        <div className="container-page text-center max-w-2xl mx-auto space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-foreground">
            Check availability
            <br />
            at your location.
          </h2>
          <p className="text-sm text-muted-foreground">
            One field. If we can reach you, the next step is a free site survey
            — no obligation, no payment.
          </p>

          <div className="pt-3">
            <CoverageCombobox centered />
          </div>

          <p className="text-xs text-muted-foreground pt-2">
            Or speak to someone —{" "}
            <a
              href={SITE.offices.lira.telHref}
              className="text-foreground font-semibold hover:text-primary transition-colors"
            >
              {SITE.offices.lira.phone}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
