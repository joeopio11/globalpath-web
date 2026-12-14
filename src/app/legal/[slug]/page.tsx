import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LEGAL_DOCUMENTS } from "@/data/legal";

export function generateStaticParams() {
  return LEGAL_DOCUMENTS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = LEGAL_DOCUMENTS.find((d) => d.slug === slug);
  if (!doc) return { title: "Legal" };
  return {
    title: doc.title,
    description: doc.intro,
  };
}

export default async function LegalDocumentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = LEGAL_DOCUMENTS.find((d) => d.slug === slug);
  if (!doc) notFound();

  return (
    <div className="pt-36 pb-24 sm:pt-44">
      <div className="container-page grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12 items-start">
        <aside className="lg:sticky lg:top-28 space-y-3">
          <div className="label text-primary">LEGAL</div>
          <nav className="flex flex-col gap-1.5 text-sm">
            {LEGAL_DOCUMENTS.map((item) => {
              const active = item.slug === doc.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/legal/${item.slug}`}
                  className={`rounded-xl px-3 py-2 transition-colors ${
                    active
                      ? "bg-card/60 text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.navTitle}
                </Link>
              );
            })}
          </nav>
        </aside>

        <article className="max-w-3xl space-y-10">
          <div className="space-y-4 border-b border-hairline pb-8">
            <div className="label">Last updated: {doc.lastUpdated}</div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              {doc.title}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              {doc.intro}
            </p>
          </div>

          <div className="space-y-8">
            {doc.sections.map((sec) => (
              <section key={sec.code} className="space-y-2.5">
                <div className="font-mono text-xs font-semibold text-primary">
                  {sec.code}
                </div>
                <h2 className="text-2xl font-bold text-foreground">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
