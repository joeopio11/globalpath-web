"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";

function SocialIcon({ id }: { id: string }) {
  if (id === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.4l.6-3H13V9.5c0-.3.2-.5.5-.5Z" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM20.44 13.02c0-3.03-1.62-4.72-4.1-4.72-1.89 0-2.74 1.04-3.21 1.77V8.5H9.76c.05.98 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.35 1.87-1.35 1.32 0 1.85 1 1.85 2.48V19.5h3.47v-6.48Z" />
      </svg>
    );
  }
  if (id === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="section-navy border-t border-hairline">
      <div className="container-page py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-hairline">
          {/* Left Column: Logo, Bio, Socials & Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <Image
                src="/brand/logo.png"
                alt="Globalpath Telecom"
                width={1270}
                height={326}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground max-w-sm">
              A Ugandan-owned internet service provider built to bring digital
              transformation to businesses and civil society — with unlimited,
              flat-priced connectivity and support you can actually reach.
            </p>

            <div className="flex items-center gap-2.5">
              {SITE.social.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline-strong bg-background/30 text-foreground/80 hover:border-primary hover:text-primary transition-colors"
                >
                  <SocialIcon id={item.id} />
                </a>
              ))}
            </div>

            <div className="space-y-2.5 max-w-sm pt-2">
              <p className="text-sm font-semibold text-foreground">
                Network notes
              </p>
              <p className="text-xs text-muted-foreground">
                Coverage updates and practical guides. One email a month, no
                marketing noise.
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 rounded-full border border-success/40 bg-success/10 px-4 py-2.5 text-xs text-success">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Subscribed to monthly network notes.</span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!email.trim()) return;
                    setSubscribed(true);
                    setEmail("");
                  }}
                  className="flex items-center rounded-xl border border-hairline-bright bg-background/50 p-1 focus-within:border-primary/70 transition-colors"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.co.ug"
                    aria-label="Email for network notes"
                    className="flex-1 bg-transparent px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground-dim focus:outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/85 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* 4 Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="label text-primary">WHAT WE DO</h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <Link href="/solutions/business-internet" className="hover:text-foreground transition-colors">
                    Business Internet
                  </Link>
                </li>
                <li>
                  <Link href="/solutions/dedicated-internet" className="hover:text-foreground transition-colors">
                    Dedicated Internet
                  </Link>
                </li>
                <li>
                  <Link href="/solutions/enterprise-wifi" className="hover:text-foreground transition-colors">
                    Enterprise Wi-Fi
                  </Link>
                </li>
                <li>
                  <Link href="/solutions/network-design" className="hover:text-foreground transition-colors">
                    Network Design
                  </Link>
                </li>
                <li>
                  <Link href="/solutions/cctv-surveillance" className="hover:text-foreground transition-colors">
                    CCTV &amp; Surveillance
                  </Link>
                </li>
                <li>
                  <Link href="/solutions/support-monitoring" className="hover:text-foreground transition-colors">
                    Support &amp; Monitoring
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="label text-primary">COMPANY</h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    About us
                  </Link>
                </li>
                <li>
                  <Link href="/industries" className="hover:text-foreground transition-colors">
                    Industries we serve
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-foreground transition-colors">
                    Our project work
                  </Link>
                </li>
                <li>
                  <Link href="/coverage" className="hover:text-foreground transition-colors">
                    Coverage
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="hover:text-foreground transition-colors">
                    Guides
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="label text-primary">CUSTOMERS</h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <Link href="/portal" className="hover:text-foreground transition-colors">
                    Client portal
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    Make a payment
                  </a>
                </li>
                <li>
                  <Link href="/packages" className="hover:text-foreground transition-colors">
                    Internet packages
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="hover:text-foreground transition-colors">
                    Help centre
                  </Link>
                </li>
                <li>
                  <Link href="/home-internet" className="hover:text-foreground transition-colors">
                    Home internet
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="label text-primary">LEGAL</h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <Link href="/legal/privacy" className="hover:text-foreground transition-colors">
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link href="/legal/terms" className="hover:text-foreground transition-colors">
                    Terms of service
                  </Link>
                </li>
                <li>
                  <Link href="/legal/acceptable-use" className="hover:text-foreground transition-colors">
                    Acceptable use
                  </Link>
                </li>
                <li>
                  <Link href="/legal/accessibility" className="hover:text-foreground transition-colors">
                    Accessibility
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact, Offices & Payments Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 py-12 border-b border-hairline">
          <div className="space-y-3">
            <h4 className="label text-primary">CONTACT US</h4>
            <div className="space-y-2.5 text-sm">
              <a
                href={SITE.offices.lira.telHref}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span className="link-underline">{SITE.offices.lira.phone}</span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span className="link-underline">{SITE.email}</span>
              </a>
              <div className="flex items-center gap-2 text-muted-foreground text-xs">
                <Clock className="h-4 w-4 text-primary shrink-0" />
                <span>{SITE.supportHours}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="label text-primary">LIRA OFFICE</h4>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{SITE.offices.lira.shortAddress}</span>
              </div>
              <a
                href={SITE.offices.lira.telHref}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span className="link-underline">{SITE.offices.lira.phone}</span>
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="label text-primary">GULU OFFICE</h4>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{SITE.offices.gulu.shortAddress}</span>
              </div>
              <a
                href={SITE.offices.gulu.telHref}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span className="link-underline">{SITE.offices.gulu.phone}</span>
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="label text-primary">JINJA OFFICE</h4>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{SITE.offices.jinja.shortAddress}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="label text-primary">PAYMENTS</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Pay your subscription online with mobile money or card, and
              download invoices any time.
            </p>
            <a
              href={SITE.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary link-underline"
            >
              Make a payment
            </a>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-8 pb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-foreground-dim">
          <p>© 2026 Globalpath Telecom. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/legal/privacy" className="hover:text-foreground transition-colors">
              Privacy policy
            </Link>
            <Link href="/legal/terms" className="hover:text-foreground transition-colors">
              Terms of service
            </Link>
            <Link href="/legal/acceptable-use" className="hover:text-foreground transition-colors">
              Acceptable use
            </Link>
            <Link href="/legal/accessibility" className="hover:text-foreground transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
