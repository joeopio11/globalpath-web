import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import { SOLUTIONS } from "@/data/solutions";
import { SolutionIcon } from "@/components/SubpagePrimitives";

export function generateStaticParams() {
  return SOLUTIONS.map((sol) => ({ slug: sol.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = SOLUTIONS.find((s) => s.slug === slug);
  if (!solution) return { title: "Solution" };
  return {
    title: solution.title,
    description: solution.description,
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = SOLUTIONS.find((s) => s.slug === slug);
  if (!solution) notFound();

  const others = SOLUTIONS.filter((s) => s.slug !== solution.slug).slice(0, 3);

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden border-b border-hairline pt-36 pb-20 sm:pt-44">
        <div className="container-page space-y-8">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All solutions</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="label text-primary">{solution.kicker}</div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
                {solution.title}
              </h1>
              <p className="text-xl font-semibold text-primary">
                {solution.headline}
              </p>
              <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
                {solution.description}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/contact?topic=sales&solution=${solution.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 transition-colors"
                >
                  <span>Request a free survey</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline-bright px-6 py-3 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  <span>See packages and pricing</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-80 w-full rounded-3xl overflow-hidden border border-hairline-strong">
                <Image
                  src={solution.pageImage}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-hairline-strong bg-card/40 p-7 sm:p-8 space-y-5">
            <div className="label text-primary">WHAT IS INCLUDED</div>
            <h2 className="text-2xl font-bold text-foreground">
              Delivered as standard
            </h2>
            <ul className="space-y-3.5">
              {solution.included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-foreground-muted"
                >
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-hairline-strong bg-card/40 p-7 sm:p-8 space-y-5">
            <div className="label text-primary">TYPICALLY CHOSEN BY</div>
            <h2 className="text-2xl font-bold text-foreground">
              Built for real Ugandan premises
            </h2>
            <ul className="space-y-3.5">
              {solution.chosenBy.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-foreground-muted"
                >
                  <Building2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* Support Strip */}
      <section className="py-16">
        <div className="container-page">
          <div className="rounded-3xl border border-hairline-strong bg-card/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 relative min-h-[240px] h-full">
              <Image
                src="/media/support.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 space-y-4">
              <div className="label text-primary">OTHER SOLUTIONS</div>
              <h2 className="text-2xl font-bold text-foreground">
                One team across your whole stack
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {others.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/solutions/${item.slug}`}
                    className="rounded-2xl border border-hairline-strong bg-background/40 p-4 hover:border-primary transition-colors"
                  >
                    <SolutionIcon
                      name={item.iconName}
                      className="h-4 w-4 text-primary mb-2"
                    />
                    <div className="text-sm font-bold text-foreground">
                      {item.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
