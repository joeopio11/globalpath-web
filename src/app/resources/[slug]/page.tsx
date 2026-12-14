import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { RESOURCE_GUIDES } from "@/data/resources";

export function generateStaticParams() {
  return RESOURCE_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = RESOURCE_GUIDES.find((g) => g.slug === slug);
  if (!guide) return { title: "Guide" };
  return {
    title: guide.title,
    description: guide.summary,
  };
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = RESOURCE_GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const moreGuides = RESOURCE_GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <div className="flex flex-col">
      <section className="border-b border-hairline pt-36 pb-14 sm:pt-44">
        <div className="container-page max-w-3xl space-y-5">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All resources</span>
          </Link>

          <div className="flex items-center gap-3 text-xs">
            <span className="rounded-full bg-primary/15 px-3 py-0.5 font-medium text-primary">
              {guide.category}
            </span>
            <span className="text-muted-foreground">
              Globalpath engineering team · {guide.readTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-foreground leading-tight">
            {guide.title}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {guide.summary}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page max-w-3xl space-y-10">
          {guide.sections.map((sec) => (
            <article key={sec.heading} className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                {sec.heading}
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                {sec.body}
              </p>
            </article>
          ))}

          <div className="rounded-3xl border border-hairline-strong bg-card/40 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-foreground">
                Questions this guide did not answer?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Ask our engineers directly or schedule a free site survey.
              </p>
            </div>
            <Link
              href="/contact?topic=sales"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground shrink-0"
            >
              <span>Talk to our team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="seam" />

      <section className="py-16 bg-surface/40">
        <div className="container-page space-y-8">
          <h2 className="text-2xl font-bold text-foreground">More guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {moreGuides.map((item) => (
              <Link
                key={item.slug}
                href={`/resources/${item.slug}`}
                className="rounded-2xl border border-hairline-strong bg-card/35 p-5 space-y-2 hover:border-primary transition-colors"
              >
                <div className="text-xs text-primary font-medium">
                  {item.category} · {item.readTime}
                </div>
                <div className="font-bold text-foreground">{item.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
