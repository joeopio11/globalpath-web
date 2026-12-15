import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CreditCard,
  ExternalLink,
  FileText,
  Headset,
  Settings,
  Users,
} from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";

import { PortalPaymentClient } from "@/components/PortalPaymentClient";

export const metadata: Metadata = {
  title: "Client & Payment Portal",
  description:
    "Pay your Globalpath Telecom monthly subscription or buy instant Wi-Fi vouchers via MTN MoMo, Airtel Money, card, or bank transfer.",
};

const CAPABILITIES = [
  {
    icon: CreditCard,
    title: "Pay your subscription",
    desc: "MTN MoMo, Airtel Money, card or bank transfer through our online portal.",
  },
  {
    icon: FileText,
    title: "Invoices and receipts",
    desc: "Download receipts and billing statements any time.",
  },
  {
    icon: Settings,
    title: "Your package details",
    desc: "View your active tier, installation location and billing cycle.",
  },
  {
    icon: ArrowRight,
    title: "Request changes",
    desc: "Upgrade speeds or request additional office Wi-Fi points.",
  },
  {
    icon: Headset,
    title: "Raise a support request",
    desc: "Direct escalation to local engineers in Lira, Gulu, and Jinja.",
  },
  {
    icon: Users,
    title: "Manage who has access",
    desc: "Separate finance billing logins from technical staff contacts.",
  },
];

export default function PortalPage() {
  return (
    <div className="flex flex-col">
      <section className="border-b border-hairline pt-36 pb-14 sm:pt-44">
        <div className="container-page max-w-4xl space-y-4">
          <div className="label text-primary">CLIENT &amp; PAYMENT PORTAL</div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">
            Pay &amp; manage your connection,{" "}
            <span className="text-primary">without a phone call.</span>
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
            Renew your monthly business package or buy an instant Wi-Fi voucher
            via MTN MoMo, Airtel Money, or card—backed 24/7 by our engineers in
            Lira, Gulu, and Jinja.
          </p>
        </div>
      </section>

      <section id="payments" className="py-16 sm:py-20 bg-surface/40 border-b border-hairline">
        <div className="container-page">
          <PortalPaymentClient />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 rounded-3xl border border-hairline-strong bg-card/45 p-7 space-y-5">
            <div className="space-y-1">
              <div className="label text-primary">EXISTING SUBSCRIBERS</div>
              <h2 className="text-xl font-bold text-foreground">
                Billing &amp; invoice portal
              </h2>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Already on a monthly business or home link? Sign in directly on the
              Globalpath subscription server to view statements, download
              past invoices, or pay by card.
            </p>

            <a
              href={SITE.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 transition-colors"
            >
              <span>Sign in to subscription portal</span>
              <ExternalLink className="h-4 w-4" />
            </a>

            <div className="pt-2 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs">
              <Link href="/contact?topic=support" className="text-primary hover:underline">
                Contact support
              </Link>
              <a
                href={getWhatsAppUrl(
                  "Hello Globalpath — I need help with my account."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                WhatsApp the team
              </a>
              <a
                href={SITE.offices.lira.telHref}
                className="font-mono text-muted-foreground hover:text-primary"
              >
                {SITE.offices.lira.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="label text-primary">WHAT IS INSIDE</div>
              <h2 className="font-display text-3xl font-bold text-foreground mt-1">
                Account features
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-hairline-strong bg-card/35 p-5 space-y-2"
                >
                  <cap.icon className="h-5 w-5 text-primary" />
                  <h3 className="font-bold text-foreground">{cap.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
