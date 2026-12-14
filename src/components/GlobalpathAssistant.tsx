"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, MessageSquare, Phone, Sparkles, X } from "lucide-react";
import { ACTIVE_BRANCHES, ALL_COVERAGE_ENTRIES } from "@/data/coverage";
import { SITE, getWhatsAppUrl } from "@/data/site";

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
  actions?: { label: string; href: string }[];
}

const QUICK_CHIPS = [
  "Do you cover Lira?",
  "How much is a 20 Mbps package?",
  "What does installation cost?",
  "Shared or dedicated — which do I need?",
  "Can you install CCTV too?",
];

function buildReply(input: string): Omit<ChatMessage, "id" | "role"> {
  const q = input.toLowerCase();

  const matchedTown = ALL_COVERAGE_ENTRIES.find((entry) =>
    q.includes(entry.label.toLowerCase())
  );

  if (
    matchedTown &&
    (q.includes("cover") ||
      q.includes("available") ||
      q.includes("branch") ||
      q.trim().length < 28)
  ) {
    if (matchedTown.available) {
      return {
        text: `Yes — we serve ${matchedTown.label} (${matchedTown.district}). Active branches: ${ACTIVE_BRANCHES.map((b) => b.name).join(", ")}.`,
        actions: [
          { label: "Check coverage", href: "/coverage" },
          {
            label: "Register your location",
            href: `/contact?topic=sales&area=${matchedTown.slug}`,
          },
        ],
      };
    }
    return {
      text: `${matchedTown.label} (${matchedTown.district}) is one of the 125 upcoming districts on our roadmap. You can register your location for rollout notifications.`,
      actions: [
        { label: "Check coverage", href: "/coverage" },
        {
          label: "Register your location",
          href: `/contact?topic=coverage&area=${matchedTown.slug}`,
        },
      ],
    };
  }

  if (q.includes("20 mbps") || q.includes("price") || q.includes("package") || q.includes("much")) {
    return {
      text: "Silver (25 Mbps) is UGX 280,000/month, Silver Upgrade (30 Mbps, Recommended) is UGX 300,000/month, Gold Upgrade (50 Mbps) is UGX 400,000/month, and Platinum (100 Mbps Dedicated) is UGX 750,000/month — all unlimited.",
      actions: [
        { label: "See packages", href: "/packages" },
        { label: "Book a free survey", href: "/contact?topic=sales" },
      ],
    };
  }

  if (q.includes("install") || q.includes("cost") || q.includes("survey")) {
    return {
      text: "The site survey is free before any commitment. One-off installation is UGX 150,000 for a medium organisation or UGX 250,000 for a large organisation, covering survey, cabling, router setup and handover.",
      actions: [
        { label: "See packages", href: "/packages" },
        { label: "Book a free survey", href: "/contact?topic=sales" },
      ],
    };
  }

  if (q.includes("shared") || q.includes("dedicated")) {
    return {
      text: "Shared packages (15–50 Mbps) work well for offices, schools, clinics and households. Dedicated lines (100 Mbps Platinum or custom 10–100 Mbps) reserve unshared capacity solely for critical operations.",
      actions: [
        { label: "Dedicated Internet", href: "/solutions/dedicated-internet" },
        { label: "Read the guide", href: "/resources/shared-or-dedicated" },
      ],
    };
  }

  if (q.includes("cctv") || q.includes("camera")) {
    return {
      text: "Yes — we specify and install IP cameras and network video recorders integrated with your network, with reserved bandwidth for smooth remote viewing.",
      actions: [
        { label: "CCTV & Surveillance", href: "/solutions/cctv-surveillance" },
        { label: "Request a survey", href: "/contact?topic=network" },
      ],
    };
  }

  return {
    text: `We cover 11 branches across Uganda (${ACTIVE_BRANCHES.map((b) => b.name).join(", ")}) with unlimited flat-priced packages from UGX 180,000/month. Reach our team 24/7 on ${SITE.offices.lira.phone}.`,
    actions: [
      { label: "Check coverage", href: "/coverage" },
      { label: "Talk to our team", href: "/contact" },
    ],
  };
}

export function GlobalpathAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [hideForMobileMenu, setHideForMobileMenu] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "intro",
      role: "bot",
      text: "Hello — I am the Globalpath assistant. I can check coverage, explain packages, talk through installation, or put you straight through to a person. What do you need?",
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setHideForMobileMenu(document.body.dataset.mobileMenu === "open");
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-mobile-menu"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = buildReply(trimmed);
    setMessages((prev) => {
      const idx = prev.length + 1;
      return [
        ...prev,
        { id: `u-${idx}`, role: "user", text: trimmed },
        { id: `b-${idx + 1}`, role: "bot", ...reply },
      ];
    });
    setInput("");
  };

  if (hideForMobileMenu) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Globalpath assistant"
          className="w-[calc(100vw-2rem)] sm:w-[370px] max-h-[min(78vh,540px)] flex flex-col rounded-2xl border border-hairline-bright bg-card/95 backdrop-blur-xl shadow-lifted overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-hairline">
            <div>
              <div className="text-sm font-semibold text-foreground">
                Globalpath assistant
              </div>
              <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                <span>Answers instantly · humans on standby</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-lg p-1 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={listRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground font-semibold"
                      : "bg-background/60 border border-hairline text-foreground"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.actions && (
                  <div className="mt-2 flex flex-wrap gap-1.5 pb-1">
                    {msg.actions.map((act) => (
                      <Link
                        key={act.label + act.href}
                        href={act.href}
                        onClick={() => setOpen(false)}
                        className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[11px] font-medium text-primary hover:bg-primary/20 transition-colors"
                      >
                        {act.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="rounded-full border border-hairline-strong bg-background/40 px-3 py-1.5 text-[11px] text-foreground-muted hover:border-primary hover:text-primary transition-colors text-left cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-hairline p-3 space-y-2.5 bg-background/45">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 rounded-full border border-hairline-bright bg-background/60 pl-3.5 pr-1.5 py-1 focus-within:border-primary"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about coverage, pricing, installs..."
                className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none min-w-0"
              />
              <button
                type="submit"
                aria-label="Send"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </form>

            <div className="flex items-center justify-between px-1 text-[11px] text-muted-foreground">
              <span>Escalate to a human:</span>
              <div className="flex items-center gap-3">
                <a
                  href={getWhatsAppUrl(
                    "Hello Globalpath — I would like to speak to your team."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-foreground hover:text-primary"
                >
                  <MessageSquare className="h-3 w-3 text-primary" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={SITE.offices.lira.telHref}
                  className="inline-flex items-center gap-1 text-foreground hover:text-primary"
                >
                  <Phone className="h-3 w-3 text-primary" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={
          open
            ? "Close the Globalpath assistant"
            : "Open the Globalpath assistant"
        }
        aria-expanded={open}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_28px_hsl(var(--primary)/0.45)] hover:bg-primary/90 transition-all cursor-pointer"
      >
        {open ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
      </button>
    </div>
  );
}
