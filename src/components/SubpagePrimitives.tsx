import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Gauge, Headset, Network, Radio, Wifi } from "lucide-react";

export function SolutionIcon({
  name,
  className = "h-5 w-5",
}: {
  name: "wifi" | "gauge" | "radio" | "network" | "camera" | "headset";
  className?: string;
}) {
  switch (name) {
    case "wifi":
      return <Wifi className={className} />;
    case "gauge":
      return <Gauge className={className} />;
    case "radio":
      return <Radio className={className} />;
    case "network":
      return <Network className={className} />;
    case "camera":
      return <Camera className={className} />;
    case "headset":
      return <Headset className={className} />;
  }
}

export function PageHeroBanner({
  kicker,
  title,
  accentTitle,
  afterAccentTitle,
  subtitle,
  image,
  primaryCta,
  secondaryCta,
  breadcrumb,
}: {
  kicker: string;
  title: string;
  accentTitle?: string;
  afterAccentTitle?: string;
  subtitle: string;
  image?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  breadcrumb?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden border-b border-hairline pt-36 pb-20 sm:pt-44 sm:pb-24">
      {image && (
        <div className="absolute inset-0">
          <Image
            src={image}
            alt=""
            fill
            priority
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/80 to-background" />
        </div>
      )}

      <div className="container-page relative z-10 max-w-4xl">
        {breadcrumb && (
          <div className="mb-4 text-xs text-muted-foreground">
            <Link href={breadcrumb.href} className="hover:text-primary transition-colors">
              {breadcrumb.label}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{kicker}</span>
          </div>
        )}
        <div className="label text-primary mb-3">{kicker}</div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.02] text-foreground">
          {title}{" "}
          {accentTitle && (
            <span className="text-primary">{accentTitle}</span>
          )}
          {afterAccentTitle && (
            <>
              {" "}
              <span className="text-white">{afterAccentTitle}</span>
            </>
          )}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
          {subtitle}
        </p>

        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 transition-colors"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-hairline-bright px-6 py-3 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <span>{secondaryCta.label}</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
