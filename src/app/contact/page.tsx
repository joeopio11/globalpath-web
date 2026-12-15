import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to a person in Uganda. Lira (+256 393 248 554), Gulu (+256 393 247 852), WhatsApp, or email info@globalpath.net.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden border-b border-hairline pt-36 pb-16 sm:pt-44">
        <div className="absolute inset-0">
          <Image
            src="/media/install.jpg"
            alt=""
            fill
            priority
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 to-background" />
        </div>
        <div className="container-page relative z-10 max-w-3xl space-y-4">
          <div className="label text-primary">CONTACT</div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">
            Talk to a person,{" "}
            <span className="text-primary">in Uganda.</span>
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Sales, support and project enquiries answered by our team in Lira
            and Gulu. Support is available 24/7.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-hairline-strong bg-card/40 p-6 space-y-2.5">
              <div className="label text-primary">LIRA HEAD OFFICE</div>
              <a
                href={SITE.offices.lira.telHref}
                className="text-2xl font-bold text-primary hover:underline block"
              >
                {SITE.offices.lira.phone}
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-1" />
                <span>{SITE.offices.lira.address}</span>
              </div>
            </div>

            <div className="rounded-3xl border border-hairline-strong bg-card/40 p-6 space-y-2.5">
              <div className="label text-primary">GULU REGIONAL OFFICE</div>
              <a
                href={SITE.offices.gulu.telHref}
                className="text-2xl font-bold text-primary hover:underline block"
              >
                {SITE.offices.gulu.phone}
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-1" />
                <span>{SITE.offices.gulu.address}</span>
              </div>
            </div>

            <div className="rounded-3xl border border-hairline-strong bg-card/40 p-6 space-y-2.5">
              <div className="label text-primary">JINJA OFFICE</div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-1" />
                <span>{SITE.offices.jinja.address}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={getWhatsAppUrl(
                  "Hello Globalpath — I would like to speak to someone."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-hairline-strong bg-card/40 p-5 space-y-2 hover:border-primary transition-colors"
              >
                <MessageSquare className="h-5 w-5 text-primary" />
                <div className="font-bold text-foreground">WhatsApp</div>
                <p className="text-xs text-muted-foreground">
                  Chat with the team — usually the fastest route.
                </p>
              </a>

              <a
                href={`mailto:${SITE.email}`}
                className="rounded-2xl border border-hairline-strong bg-card/40 p-5 space-y-2 hover:border-primary transition-colors"
              >
                <Mail className="h-5 w-5 text-primary" />
                <div className="font-bold text-foreground">Email</div>
                <p className="text-xs text-muted-foreground">
                  {SITE.email} — replied within one working day.
                </p>
              </a>
            </div>

            <div className="rounded-3xl border border-hairline-strong bg-card/40 p-6 space-y-4">
              <div className="flex items-center gap-2 label text-primary">
                <Phone className="h-3.5 w-3.5" />
                <span>WHAT HAPPENS NEXT</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {[
                  { metric: "Same day", label: "Acknowledge enquiry" },
                  { metric: "Free", label: "Site survey" },
                  { metric: "2 days", label: "Written proposal after survey" },
                  { metric: "24/7", label: "Support once live" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-2xl border border-hairline bg-background/45 p-3.5"
                  >
                    <div className="text-lg font-bold text-primary">
                      {row.metric}
                    </div>
                    <div className="text-muted-foreground mt-0.5">
                      {row.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[520px] rounded-3xl border border-hairline bg-card/30 animate-pulse" />
              }
            >
              <ContactFormClient />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
