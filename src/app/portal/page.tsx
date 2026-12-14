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

export const metadata: Metadata = {
  title: "Client portal",
  description:
    "Your Globalpath Telecom account without a phone call — pay your subscription online, view invoices, or request support.",
};

const CAPABILITIES = [
  {
    icon: CreditCard,
    title: "Pay your subscription",
    desc: "Mobile money, card or bank transfer through our online portal.",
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
    desc: "Direct escalation to local engineers in Lira and Gulu.",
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
      <section className="border-b border-hairline pt-36 pb-16 sm:pt-44">
        <div className="container-page max-w-3xl space-y-4">
          <div className="label text-primary">CLIENT PORTAL</div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">
            Your account,{" "}
            <span className="text-primary">without a phone call.</span>
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Pay your monthly subscription online via Mobile Money or card, or
            contact our team directly if you need account changes.
          </p>
        </div>
      </section>

      <section id="payments" className="py-20">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 rounded-3xl border border-hairline-strong bg-card/45 p-7 space-y-5">
            <h2 className="text-xl font-bold text-foreground">Sign in</h2>

            <div className="space-y-4 opacity-85">
              <div className="space-y-1.5">
                <label htmlFor="portal-email" className="text-xs text-foreground">
                  Account email*
                </label>
                <input
                  id="portal-email"
                  type="email"
                  disabled
                  placeholder="you@organisation.co.ug"
                  className="w-full rounded-xl border border-hairline-bright bg-background/55 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground-dim"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="portal-pass" className="text-xs text-foreground">
                  Password*
                </label>
                <input
                  id="portal-pass"
                  type="password"
                  disabled
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-hairline-bright bg-background/55 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground-dim"
                />
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2 text-muted-foreground">
                  <input type="checkbox" disabled className="rounded" />
                  <span>Keep me signed in</span>
                </label>
                <Link
                  href="/contact?topic=support"
                  className="text-primary hover:underline"
                >
                  Forgotten password?
                </Link>
              </div>

              <button
                type="button"
                disabled
                className="w-full rounded-full border border-hairline-bright bg-background/40 py-2.5 text-xs font-semibold text-muted-foreground cursor-not-allowed"
              >
                Sign in
              </button>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              This sign-in form is not yet connected to the billing system. To
              pay your subscription now, use our live billing portal below:
            </p>

            <a
              href={SITE.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 transition-colors"
            >
              <span>Open the payment portal</span>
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
