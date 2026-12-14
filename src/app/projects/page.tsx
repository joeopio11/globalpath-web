import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ENGINEERING_HABITS, SECTOR_PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Our project work",
  description:
    "Representative deployments across education, healthcare, hospitality, banking, corporate offices and manufacturing in Uganda.",
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden border-b border-hairline pt-36 pb-20 sm:pt-44">
        <div className="absolute inset-0">
          <Image
            src="/media/install.jpg"
            alt=""
            fill
            priority
            className="object-cover opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 to-background" />
        </div>
        <div className="container-page relative z-10 max-w-4xl space-y-5">
          <div className="label text-primary">OUR PROJECT WORK</div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.03]">
            The work,{" "}
            <span className="text-primary">described honestly.</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Representative deployments across six sectors — described plainly
            without revealing client premises internals pending written client
            consent.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/contact?topic=enterprise"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85"
            >
              <span>Discuss a project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 rounded-full border border-hairline-bright px-6 py-3 text-sm font-semibold text-foreground hover:border-primary hover:text-primary"
            >
              <span>Industries we serve</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECTOR_PROJECTS.map((project) => (
            <div
              key={project.title}
              className="rounded-3xl border border-hairline-strong bg-card/35 p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-primary/15 px-3 py-0.5 text-[11px] font-medium text-primary">
                  {project.sector}
                </span>
                <h2 className="text-xl font-bold text-foreground">
                  {project.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.summary}
                </p>
                <ul className="space-y-2 pt-1">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-foreground-muted"
                    >
                      <Check className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-hairline bg-background/45 p-4 space-y-1">
                <div className="label text-success">RESULT</div>
                <p className="text-xs text-foreground-muted leading-relaxed">
                  {project.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="seam" />

      <section className="py-20 bg-surface/40">
        <div className="container-page space-y-10">
          <div className="space-y-2">
            <div className="label text-primary">OUR APPROACH</div>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Four habits on every project
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ENGINEERING_HABITS.map((habit) => (
              <div
                key={habit.step}
                className="rounded-3xl border border-hairline-strong bg-card/35 p-6 space-y-2.5"
              >
                <div className="font-mono text-xs font-bold text-primary">
                  {habit.step}
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {habit.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {habit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="seam" />

      <section className="py-20">
        <div className="container-page space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="label text-primary">DELIVERY</div>
              <h2 className="font-display text-3xl font-bold text-foreground mt-1">
                Start to finish
              </h2>
            </div>
            <Link
              href="/contact?topic=enterprise"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <span>Request a survey</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SITE.deliverySteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-hairline-strong bg-card/35 p-5 space-y-2"
              >
                <div className="flex items-center justify-between text-xs font-mono text-primary">
                  <span>{step.code}</span>
                  <span>{step.timing}</span>
                </div>
                <div className="font-bold text-foreground">{step.title}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
