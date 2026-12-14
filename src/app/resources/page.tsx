import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RESOURCE_GUIDES } from "@/data/resources";
import { FAQS } from "@/data/support";
import { PageHeroBanner } from "@/components/SubpagePrimitives";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Guides written to be useful, not to rank. Choosing packages, sizing bandwidth, office Wi-Fi design, and CCTV planning.",
};

export default function ResourcesPage() {
  const buyingFaqs = FAQS.slice(0, 6);

  return (
    <div className="flex flex-col">
      <PageHeroBanner
        kicker="RESOURCES"
        title="Guides written to be useful,"
        accentTitle="not to rank."
        subtitle="Practical notes from the Globalpath engineering team on choosing shared vs. dedicated bandwidth, sizing office links, fixing indoor Wi-Fi and planning CCTV."
        image="/media/pages/resources.jpg"
        breadcrumb={{ label: "Home", href: "/" }}
      />

      <section className="py-20">
        <div className="container-page grid grid-cols-1 md:grid-cols-2 gap-6">
          {RESOURCE_GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/resources/${guide.slug}`}
              className="group rounded-3xl border border-hairline-strong bg-card/35 p-7 flex flex-col justify-between gap-5 hover:border-primary transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-primary/15 px-3 py-0.5 font-medium text-primary">
                    {guide.category}
                  </span>
                  <span className="text-muted-foreground">{guide.readTime}</span>
                </div>
                <h2 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {guide.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {guide.summary}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                <span>Read guide</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="seam" />

      {/* Buying Questions */}
      <section className="py-20 bg-surface/40">
        <div className="container-page max-w-4xl space-y-8">
          <div className="space-y-2">
            <div className="label text-primary">BUYING QUESTIONS</div>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Quick answers before you choose
            </h2>
          </div>

          <div className="border-t border-hairline">
            {buyingFaqs.map((faq) => (
              <details key={faq.id} className="group border-b border-hairline py-4">
                <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-foreground group-hover:text-primary">
                  <span>{faq.question}</span>
                  <span className="text-primary text-lg">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="seam" />

      <section className="py-20">
        <div className="container-page text-center max-w-2xl mx-auto space-y-5">
          <div className="label text-primary">ONE EMAIL A MONTH</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Read enough? Let&apos;s look at your premises.
          </h2>
          <p className="text-sm text-muted-foreground">
            Book a free on-site engineering survey with zero obligation.
          </p>
          <div className="pt-2">
            <Link
              href="/contact?topic=sales"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85"
            >
              <span>Request a free survey</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
