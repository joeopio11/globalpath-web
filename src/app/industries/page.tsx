import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { INDUSTRIES } from "@/data/projects";
import { ClientLogoWall } from "@/components/ClientLogoWall";
import { PageHeroBanner } from "@/components/SubpagePrimitives";

export const metadata: Metadata = {
  title: "Industries we serve",
  description:
    "Connectivity and network design for Ugandan education, healthcare, hospitality, corporate, government, manufacturing, finance and NGOs.",
};

const INSET_GALLERY = [
  { src: "/media/inset/healthcare.jpg", caption: "Healthcare & clinics" },
  { src: "/media/inset/education.jpg", caption: "Education & campuses" },
  { src: "/media/inset/commerce.jpg", caption: "Commerce & retail" },
  { src: "/media/inset/hardware.jpg", caption: "Structured hardware" },
];

export default function IndustriesPage() {
  return (
    <div className="flex flex-col">
      <PageHeroBanner
        kicker="INDUSTRIES WE SERVE"
        title="Every sector has its own way"
        accentTitle="of breaking a network."
        subtitle="Eight Ugandan sectors we build and support connectivity for — from referral hospitals and commercial banks to universities, hotels and regional NGOs."
        image="/media/pages/industries.jpg"
        primaryCta={{ label: "Talk to our team", href: "/contact?topic=enterprise" }}
        secondaryCta={{ label: "See project work", href: "/projects" }}
      />

      {/* Inset Sector Photography Row */}
      <section className="py-12 border-b border-hairline bg-surface/35">
        <div className="container-page grid grid-cols-2 lg:grid-cols-4 gap-4">
          {INSET_GALLERY.map((item) => (
            <div
              key={item.caption}
              className="relative h-40 rounded-2xl overflow-hidden border border-hairline-strong"
            >
              <Image
                src={item.src}
                alt={item.caption}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/25 to-transparent" />
              <span className="absolute bottom-3 left-4 text-xs font-semibold text-foreground">
                {item.caption}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container-page grid grid-cols-1 md:grid-cols-2 gap-6">
          {INDUSTRIES.map((ind) => (
            <div
              key={ind.slug}
              className="rounded-3xl border border-hairline-strong bg-card/35 p-7 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {ind.solutions.map((sol) => (
                    <span
                      key={sol}
                      className="rounded-full bg-primary/15 px-3 py-0.5 text-[11px] font-medium text-primary"
                    >
                      {sol}
                    </span>
                  ))}
                </div>
                <h2 className="text-2xl font-bold text-foreground">
                  {ind.name}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {ind.summary}
                </p>
                <div className="space-y-2 pt-1">
                  <div className="label">WHAT THIS SECTOR NEEDS</div>
                  <ul className="space-y-2">
                    {ind.needs.map((need) => (
                      <li
                        key={need}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground-muted"
                      >
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{need}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 border-t border-hairline">
                <Link
                  href={`/contact?topic=enterprise&solution=${ind.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Talk about {ind.name.toLowerCase()}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="seam" />

      <section className="py-16 bg-surface/40">
        <div className="container-page space-y-8">
          <div className="text-center label">
            TRUSTED BY ORGANISATIONS ACROSS UGANDA
          </div>
          <ClientLogoWall />
        </div>
      </section>
    </div>
  );
}
