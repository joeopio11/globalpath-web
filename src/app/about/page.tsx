import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Home, MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";
import { SOLUTIONS } from "@/data/solutions";
import { ClientLogoWall } from "@/components/ClientLogoWall";
import { PageHeroBanner, SolutionIcon } from "@/components/SubpagePrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ugandan ambition deserves world-class infrastructure. Built to international quality standards and backed by local engineering teams in Lira, Gulu, and Jinja.",
};

export default function AboutPage() {
  const featuredSolutions = SOLUTIONS.filter((s) => s.featured);
  const secondarySolutions = SOLUTIONS.filter((s) => !s.featured);

  return (
    <div className="flex flex-col">
      <PageHeroBanner
        kicker="WHY WE BUILT GLOBALPATH"
        title="Ugandan ambition deserves"
        accentTitle="world-class infrastructure."
        subtitle="Too many businesses in Uganda are held back by narrow coverage, unstable links, and maintenance delays that bring operations to a standstill. We founded Globalpath Telecom to close that gap—building networks to the same quality standards expected in the developed world, backed by customer care and field maintenance teams who treat every minute of your uptime as critical."
        image="/media/pages/about.jpg"
        primaryCta={{ label: "Talk to our team", href: "/contact" }}
        secondaryCta={{ label: "See our project work", href: "/projects" }}
      />

      <section className="py-20">
        <div className="container-page space-y-10">
          <div className="max-w-3xl space-y-4">
            <div className="label text-primary">WORLD-CLASS INTERNET, HERE</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Built in Uganda, for Ugandan organisations.
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              We invest in network quality rather than marketing noise — using
              current infrastructure, published flat pricing, unlimited monthly
              data and a local engineering team instead of automated queues.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Value for your business",
                body: "Unlimited usage at flat monthly UGX rates so finance teams never face sudden mid-month top-up costs.",
              },
              {
                title: "A world-class connection",
                body: "Designed to international standards with reliable routing, surveyed RF paths and continuous monitoring.",
              },
              {
                title: "A customer experience team",
                body: "People in Lira, Gulu, and Jinja reachable 24/7 by phone or WhatsApp who know your site directly.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-hairline-strong bg-card/35 p-7 space-y-3"
              >
                <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* What we do — Choose your connection */}
      <section id="what-we-do" className="py-20 bg-surface/40">
        <div className="container-page space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="label text-primary">WHAT WE DO</div>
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

      <section className="py-20">
        <div className="container-page space-y-8">
          <div className="text-center label">
            TRUSTED BY ORGANISATIONS ACROSS UGANDA
          </div>
          <ClientLogoWall />
        </div>
      </section>

      <div className="seam" />

      <section className="py-20 bg-surface/40">
        <div className="container-page space-y-10">
          <div className="space-y-2">
            <div className="label text-primary">HOW WE WORK</div>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Four commitments
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                title: "Ugandan owned, Ugandan run",
                desc: "Built and staffed locally across Lira, Gulu and regional branches.",
              },
              {
                step: "02",
                title: "Unlimited, transparently priced",
                desc: "Flat monthly UGX rates published openly.",
              },
              {
                step: "03",
                title: "Survey before promise",
                desc: "Free on-site verification before any proposal or payment.",
              },
              {
                step: "04",
                title: "One accountable team",
                desc: "Connectivity, Wi-Fi, cabling and CCTV supported together.",
              },
            ].map((p) => (
              <div
                key={p.step}
                className="rounded-3xl border border-hairline-strong bg-card/35 p-6 space-y-2.5"
              >
                <div className="font-mono text-xs font-bold text-primary">
                  {p.step}
                </div>
                <h3 className="text-lg font-bold text-foreground">{p.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* Where we are */}
      <section className="py-20">
        <div className="container-page space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="label text-primary">WHERE WE ARE</div>
              <h2 className="font-display text-3xl font-bold text-foreground mt-1">
                Offices in Lira, Gulu and Jinja
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <span>Arrange a visit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[SITE.offices.lira, SITE.offices.gulu, SITE.offices.jinja].map(
              (office) => (
                <div
                  key={office.city}
                  className="rounded-3xl border border-hairline-strong bg-card/45 p-7 space-y-3"
                >
                  <div className="label text-primary">{office.label}</div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {office.city}
                  </h3>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-1" />
                    <span>{office.address}</span>
                  </div>
                  {"phone" in office && office.phone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-primary shrink-0" />
                      <a
                        href={office.telHref}
                        className="font-mono text-primary hover:underline"
                      >
                        {office.phone}
                      </a>
                    </div>
                  )}
                </div>
              )
            )}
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
              <div className="label text-primary">24/7 LOCAL SUPPORT</div>
              <h3 className="text-2xl font-bold text-foreground">
                Engineers who know your premises
              </h3>
              <p className="text-sm text-muted-foreground">
                Support available 24/7 by phone and WhatsApp; offices open
                Monday to Saturday.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
