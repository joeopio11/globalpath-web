import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MessageSquare, Phone } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { RESOURCE_GUIDES } from "@/data/resources";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHeroBanner } from "@/components/SubpagePrimitives";

export const metadata: Metadata = {
  title: "Help centre",
  description:
    "24/7 WhatsApp and phone support in Lira and Gulu, 16 frequently asked questions, and practical connectivity guides.",
};

export default function SupportPage() {
  return (
    <div className="flex flex-col">
      <PageHeroBanner
        kicker="HELP CENTRE"
        title="Most questions"
        accentTitle="have a short answer."
        subtitle="Reach our team 24/7 via WhatsApp or phone, browse 16 answers across seven topics, or read our practical guides."
        image="/media/pages/support-person.jpg"
      />

      <section className="py-12 border-b border-hairline bg-surface/40">
        <div className="container-page grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href={getWhatsAppUrl(
              "Hello Globalpath — I need help with my connection."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-hairline-strong bg-card/40 p-5 space-y-2 hover:border-primary transition-colors"
          >
            <MessageSquare className="h-5 w-5 text-primary" />
            <div className="font-bold text-foreground">WhatsApp (24/7)</div>
            <p className="text-xs text-muted-foreground">
              Chat directly with support
            </p>
          </a>

          <a
            href={SITE.offices.lira.telHref}
            className="rounded-2xl border border-hairline-strong bg-card/40 p-5 space-y-2 hover:border-primary transition-colors"
          >
            <Phone className="h-5 w-5 text-primary" />
            <div className="font-bold text-foreground">Lira office (24/7)</div>
            <p className="text-xs font-mono text-primary">
              {SITE.offices.lira.phone}
            </p>
          </a>

          <a
            href={SITE.offices.gulu.telHref}
            className="rounded-2xl border border-hairline-strong bg-card/40 p-5 space-y-2 hover:border-primary transition-colors"
          >
            <Phone className="h-5 w-5 text-primary" />
            <div className="font-bold text-foreground">Gulu office (24/7)</div>
            <p className="text-xs font-mono text-primary">
              {SITE.offices.gulu.phone}
            </p>
          </a>

          <a
            href={`mailto:${SITE.email}`}
            className="rounded-2xl border border-hairline-strong bg-card/40 p-5 space-y-2 hover:border-primary transition-colors"
          >
            <Mail className="h-5 w-5 text-primary" />
            <div className="font-bold text-foreground">Email</div>
            <p className="text-xs text-muted-foreground">
              {SITE.email} · Within 1 working day
            </p>
          </a>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page max-w-4xl space-y-8">
          <div className="space-y-2">
            <div className="label text-primary">FREQUENTLY ASKED QUESTIONS</div>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Filter by topic
            </h2>
          </div>

          <FaqAccordion variant="full" />
        </div>
      </section>

      <div className="seam" />

      <section className="py-20 bg-surface/40">
        <div className="container-page space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="label text-primary">PRACTICAL GUIDES</div>
              <h2 className="font-display text-3xl font-bold text-foreground mt-1">
                In-depth advice
              </h2>
            </div>
            <Link
              href="/resources"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              <span>All resources</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {RESOURCE_GUIDES.map((g) => (
              <Link
                key={g.slug}
                href={`/resources/${g.slug}`}
                className="rounded-3xl border border-hairline-strong bg-card/35 p-6 space-y-2.5 hover:border-primary transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="text-primary font-medium">{g.category}</span>
                  <span>{g.readTime}</span>
                </div>
                <h3 className="text-lg font-bold text-foreground">{g.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {g.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
