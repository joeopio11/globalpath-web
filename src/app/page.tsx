import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Globe,
  Headset,
  HelpCircle,
  Home,
  Infinity as InfinityIcon,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { SOLUTIONS } from "@/data/solutions";
import { CoverageCombobox } from "@/components/CoverageCombobox";
import { PackagesGrid } from "@/components/PackagesGrid";
import { ClientLogoWall } from "@/components/ClientLogoWall";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SolutionIcon } from "@/components/SubpagePrimitives";

export default function HomePage() {
  const featuredSolutions = SOLUTIONS.filter((s) => s.featured);
  const secondarySolutions = SOLUTIONS.filter((s) => !s.featured);

  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-20">
        <div className="absolute inset-0">
          <Image
            src="/media/hero.jpg"
            alt=""
            fill
            priority
            className="object-cover opacity-50"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/70" />
        </div>

        <div className="container-page relative z-10 py-12">
          <div className="max-w-2xl space-y-6">
            <div className="label">WORLD-CLASS BUSINESS INTERNET</div>

            <h2 className="font-display text-5xl sm:text-6xl lg:text-[5rem] font-bold tracking-tight leading-[0.98] text-foreground">
              Global-standard internet.
              <br />
              <span className="text-primary">Built for Uganda.</span>
            </h2>

            <p className="text-base sm:text-lg text-foreground-muted/85 leading-relaxed max-w-xl">
              Consistent, high-quality connectivity designed to international
              standards—backed by rapid local maintenance so Ugandan businesses
              can compete anywhere.
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="inline-flex items-center overflow-hidden rounded-full border border-hairline-strong bg-background/60">
                <span className="bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                  Free
                </span>
                <span className="px-3 py-1 font-medium text-foreground">
                  site survey
                </span>
              </span>
              <span className="text-foreground-muted">
                Packages from{" "}
                <strong className="text-primary font-semibold">
                  UGX 180,000
                </strong>{" "}
                a month
              </span>
            </div>

            <div className="pt-1">
              <CoverageCombobox />
            </div>
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* 2. 4-COLUMN METRICS STRIP */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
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

      {/* 3. WHAT WE DO — CHOOSE YOUR CONNECTION */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="container-page space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="label">WHAT WE DO</div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Choose your connection.
            </h2>
            <div className="h-0.5 w-10 bg-primary mx-auto rounded-full" />
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              One office, a whole campus or a branch network — there is a
              Globalpath service built for it, installed and supported by the
              same team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredSolutions.map((sol) => (
              <Link
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                className="group rounded-3xl border border-hairline-strong bg-card/35 overflow-hidden flex flex-col hover:border-primary/60 transition-colors duration-200"
              >
                <div className="relative h-60 w-full overflow-hidden">
                  {sol.homeImage && (
                    <Image
                      src={sol.homeImage}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
                  <span className="absolute bottom-3 left-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elevated">
                    <SolutionIcon name={sol.iconName} className="h-5 w-5" />
                  </span>
                </div>

                <div className="p-6 pt-4 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-foreground">
                    {sol.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                    {sol.summary}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    <span>Explore {sol.title.toLowerCase()}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Also from Globalpath */}
          <div className="rounded-3xl border border-hairline-strong bg-card/25 p-5 sm:p-7">
            <div className="text-center text-xs text-muted-foreground mb-5">
              Also from Globalpath
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {secondarySolutions.map((sol) => (
                <Link
                  key={sol.slug}
                  href={`/solutions/${sol.slug}`}
                  className="group flex flex-col items-center gap-2.5 text-center p-3 rounded-2xl hover:bg-card/40 transition-colors"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong text-primary group-hover:border-primary transition-colors">
                    <SolutionIcon name={sol.iconName} className="h-4 w-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-foreground-muted group-hover:text-primary transition-colors">
                    {sol.shortTitle}
                  </span>
                </Link>
              ))}
              <Link
                href="/home-internet"
                className="group flex flex-col items-center gap-2.5 text-center p-3 rounded-2xl hover:bg-card/40 transition-colors"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong text-primary group-hover:border-primary transition-colors">
                  <Home className="h-4 w-4" />
                </span>
                <span className="text-xs sm:text-sm font-medium text-foreground-muted group-hover:text-primary transition-colors">
                  Home internet
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* 4. INTERNET PACKAGES */}
      <section className="bg-surface/50 py-20 sm:py-24 lg:py-28">
        <div className="container-page space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="label">INTERNET PACKAGES</div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Unlimited internet.
              <br />
              <span className="text-primary">One flat monthly price.</span>
            </h2>
            <div className="h-0.5 w-10 bg-primary mx-auto rounded-full" />
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Seven packages, from Bronze to Platinum. Choose by how many people
              share the connection, or ask for Custom Speed if you need
              something else.
            </p>
          </div>

          <PackagesGrid />
        </div>
      </section>

      <div className="seam" />

      {/* 5. TRUSTED ORGANISATIONS */}
      <section className="py-16 sm:py-20">
        <div className="container-page space-y-8">
          <div className="text-center label">
            TRUSTED BY ORGANISATIONS ACROSS UGANDA
          </div>
          <ClientLogoWall />
        </div>
      </section>

      <div className="seam" />

      {/* 6. GETTING CONNECTED — 5-STEP TIMELINE */}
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

      {/* 7. COVERAGE BANNER */}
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

      {/* 8. TALK TO OUR TEAM */}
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
                  People in Lira and Gulu who know the network, reachable 24/7.
                  Call, message or email — whichever suits you.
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

      {/* 9. QUESTIONS */}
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

      {/* 10. PRE-FOOTER COVERAGE CTA */}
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
