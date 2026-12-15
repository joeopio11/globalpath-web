"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  CreditCard,
  Mail,
  MapPin,
  Menu,
  Phone,
  User,
  X,
} from "lucide-react";
import { SITE } from "@/data/site";

const NAV_LINKS = [
  { label: "Packages", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const mobileOpen = openMenuPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.dataset.mobileMenu = "open";
      document.body.style.overflow = "hidden";
    } else {
      delete document.body.dataset.mobileMenu;
      document.body.style.overflow = "";
    }
    return () => {
      delete document.body.dataset.mobileMenu;
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-colors duration-200">
      {/* Top Utility Bar */}
      <div
        className={`hidden md:block border-b border-hairline bg-background/85 backdrop-blur-md transition-all duration-200 overflow-hidden ${
          scrolled ? "max-h-0 border-b-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="container-page flex h-9 items-center justify-between text-[12px] text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground">
              24/7 support
            </span>
            <a
              href={SITE.offices.lira.telHref}
              className="inline-flex items-center gap-1.5 text-foreground/90 hover:text-primary transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              <span>{SITE.offices.lira.phone}</span>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-1.5 text-foreground/90 hover:text-primary transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-primary" />
              <span>{SITE.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-5">
            <Link
              href="/portal#payments"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span>Pay your bill</span>
            </Link>
            <Link
              href="/portal"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <User className="h-3.5 w-3.5" />
              <span>Client portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div
        className={`border-b transition-all duration-200 ${
          scrolled
            ? "border-hairline-strong bg-background/90 backdrop-blur-md shadow-elevated"
            : "border-hairline bg-background/50 backdrop-blur-md"
        }`}
      >
        <div className="container-page flex h-[72px] items-center justify-between gap-4">
          <Link href="/" className="shrink-0">
            <Image
              src="/brand/logo.png"
              alt="Globalpath Telecom"
              width={1270}
              height={326}
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/" || pathname.startsWith("/packages")
                  : link.href === "/about"
                  ? pathname.startsWith("/about") ||
                    pathname.startsWith("/solutions")
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13.5px] font-medium transition-colors duration-200 ${
                    active
                      ? "text-primary"
                      : "text-foreground/85 hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <Link
              href="/coverage"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline-bright px-4 py-2 text-[13.5px] font-semibold text-foreground transition-colors duration-200 ease-out hover:border-primary hover:text-primary"
            >
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span>Coverage</span>
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2 text-[13.5px] font-semibold text-primary-foreground transition-colors duration-200 ease-out hover:bg-primary/85"
            >
              <span>Get connected</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() =>
              setOpenMenuPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline-bright bg-background/60 text-foreground"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-[73px] bottom-0 z-50 bg-background/98 backdrop-blur-xl overflow-y-auto">
          <div className="container-page py-6 flex flex-col gap-3">
            {[
              { label: "Packages", href: "/" },
              { label: "About", href: "/about" },
              { label: "What we do", href: "/about#what-we-do" },
              { label: "Coverage", href: "/coverage" },
              { label: "Our project work", href: "/projects" },
              { label: "Industries", href: "/industries" },
              { label: "Help centre", href: "/support" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenMenuPath(null)}
                className="flex items-center justify-between rounded-xl border border-hairline bg-card/40 px-4 py-3 text-base font-medium text-foreground hover:border-primary"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-primary" />
              </Link>
            ))}

            <div className="pt-3 grid grid-cols-1 gap-2.5">
              <Link
                href="/contact"
                onClick={() => setOpenMenuPath(null)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                <span>Get connected</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/portal"
                onClick={() => setOpenMenuPath(null)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline-bright px-5 py-3 text-sm font-semibold text-foreground"
              >
                <User className="h-4 w-4 text-primary" />
                <span>Client portal</span>
              </Link>
            </div>

            <div className="mt-4 rounded-2xl border border-hairline bg-card/40 p-4 text-xs text-muted-foreground space-y-2">
              <div className="flex items-center justify-between">
                <span>24/7 Support (Lira)</span>
                <a
                  href={SITE.offices.lira.telHref}
                  className="font-mono text-primary"
                >
                  {SITE.offices.lira.phone}
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span>Gulu Office</span>
                <a
                  href={SITE.offices.gulu.telHref}
                  className="font-mono text-primary"
                >
                  {SITE.offices.gulu.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
