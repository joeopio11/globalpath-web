"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";

export function StickySurveyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 440);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline-strong bg-background/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-3 pr-20 sm:pr-24">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary shrink-0">
            Free
          </span>
          <span className="text-xs sm:text-sm text-foreground-muted truncate">
            Site survey before any commitment
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={SITE.offices.lira.telHref}
            aria-label="Call Globalpath Telecom"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-bright text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href={getWhatsAppUrl(
              "Hello Globalpath — I would like to check availability at my location."
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message sales on WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-bright text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            <MessageSquare className="h-4 w-4" />
          </a>
          <Link
            href="/coverage"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 sm:px-5 py-2.5 text-xs sm:text-[13.5px] font-semibold text-primary-foreground hover:bg-primary/85 transition-colors"
          >
            <span>Check availability</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
