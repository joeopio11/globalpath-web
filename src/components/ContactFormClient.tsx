"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";

const TOPICS = [
  { value: "sales", label: "New connection or package change" },
  { value: "coverage", label: "Service in my area (coming soon)" },
  { value: "support", label: "Technical support" },
  { value: "enterprise", label: "Enterprise, government or multi-site" },
  { value: "network", label: "Network design, cabling or CCTV" },
  { value: "partnership", label: "Partnership or wholesale" },
  { value: "careers", label: "Working with us" },
  { value: "press", label: "Press enquiry" },
];

function buildInitialMessage(
  qArea: string | null,
  qPackage: string | null,
  qSolution: string | null
) {
  const lines: string[] = [];
  if (qPackage) lines.push(`Package: ${qPackage.replace(/-/g, " ")}.`);
  if (qSolution) lines.push(`Solution: ${qSolution.replace(/-/g, " ")}.`);
  if (qArea) lines.push(`Location: ${qArea.replace(/-/g, " ")}.`);
  return lines.join(" ");
}

function ContactFormInner({
  initialTopic,
  initialMessage,
}: {
  initialTopic: string;
  initialMessage: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(initialTopic);
  const [message, setMessage] = useState(initialMessage);
  const [callback, setCallback] = useState("No, email is fine");
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-3xl border border-success/45 bg-card/50 p-8 space-y-5">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-success/15 text-success">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Message received</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Thank you, <span className="text-foreground font-semibold">{name}</span>. Our team in Lira and Gulu acknowledges enquiries on the same day.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={getWhatsAppUrl(
              `Hello Globalpath — I sent an enquiry (${topic}) from ${name} (${email}). ${message}`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Follow up on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="rounded-full border border-hairline-bright px-5 py-2.5 text-xs font-semibold text-foreground cursor-pointer"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !message.trim() || !consent) return;
        setSent(true);
      }}
      className="rounded-3xl border border-hairline-strong bg-card/45 p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1">
        <div className="label text-primary">REQUEST A CONSULTATION</div>
        <h2 className="text-2xl font-bold text-foreground">
          Tell us what you need
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="c-name" className="text-xs font-medium text-foreground">
            Full name*
          </label>
          <input
            id="c-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-hairline-bright bg-background/55 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground-dim focus:border-primary focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="c-email" className="text-xs font-medium text-foreground">
            Email*
          </label>
          <input
            id="c-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-hairline-bright bg-background/55 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground-dim focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="c-phone" className="text-xs font-medium text-foreground">
            Phone (Optional)
          </label>
          <input
            id="c-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+256 7XX XXX XXX"
            className="w-full rounded-xl border border-hairline-bright bg-background/55 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground-dim focus:border-primary focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="c-topic" className="text-xs font-medium text-foreground">
            What is this about?*
          </label>
          <select
            id="c-topic"
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-xl border border-hairline-bright bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            {TOPICS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="c-message" className="text-xs font-medium text-foreground">
          Message*
        </label>
        <textarea
          id="c-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you need. The more detail you give, the more useful our first reply will be."
          className="w-full rounded-xl border border-hairline-bright bg-background/55 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground-dim focus:border-primary focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="c-callback" className="text-xs font-medium text-foreground">
          Would you like a callback?
        </label>
        <select
          id="c-callback"
          value={callback}
          onChange={(e) => setCallback(e.target.value)}
          className="w-full rounded-xl border border-hairline-bright bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
        >
          <option value="No, email is fine">No, email is fine</option>
          <option value="Yes — call me today">Yes — call me today</option>
          <option value="Yes — call me tomorrow">Yes — call me tomorrow</option>
        </select>
      </div>

      <label
        htmlFor="c-consent"
        className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer"
      >
        <input
          id="c-consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded accent-primary"
        />
        <span>
          I agree that Global Path may contact me about this message and I have
          read the{" "}
          <Link href="/legal/privacy" className="text-primary link-underline">
            privacy policy
          </Link>
          .
        </span>
      </label>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 transition-colors cursor-pointer"
      >
        <span>Send message</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const qTopic = searchParams.get("topic");
  const initialTopic =
    qTopic && TOPICS.some((t) => t.value === qTopic) ? qTopic : "sales";
  const initialMessage = buildInitialMessage(
    searchParams.get("area"),
    searchParams.get("package"),
    searchParams.get("solution")
  );

  return (
    <ContactFormInner
      key={searchParams.toString()}
      initialTopic={initialTopic}
      initialMessage={initialMessage}
    />
  );
}
