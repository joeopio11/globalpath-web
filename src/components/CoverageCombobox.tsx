"use client";

import React, { useId, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { ALL_COVERAGE_ENTRIES, CoverageLookupEntry } from "@/data/coverage";

interface CoverageComboboxProps {
  placeholder?: string;
  centered?: boolean;
  onBranchSelected?: (slug: string) => void;
}

export function CoverageCombobox({
  placeholder = "Enter your town or district",
  centered = false,
  onBranchSelected,
}: CoverageComboboxProps) {
  const listboxId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<CoverageLookupEntry | null>(null);
  const [unlisted, setUnlisted] = useState<string | null>(null);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return ALL_COVERAGE_ENTRIES.filter((item) => item.available).slice(0, 6);
    }
    const prefix = ALL_COVERAGE_ENTRIES.filter((item) =>
      item.label.toLowerCase().startsWith(q)
    );
    const contains = ALL_COVERAGE_ENTRIES.filter(
      (item) =>
        !item.label.toLowerCase().startsWith(q) &&
        (item.label.toLowerCase().includes(q) ||
          item.district.toLowerCase().includes(q))
    );
    return [...prefix, ...contains].slice(0, 7);
  }, [query]);

  const choose = (entry: CoverageLookupEntry) => {
    setQuery(entry.label);
    setSelected(entry);
    setUnlisted(null);
    setOpen(false);
    if (entry.available && onBranchSelected) {
      onBranchSelected(entry.slug);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) {
      setOpen(true);
      return;
    }
    const exact = ALL_COVERAGE_ENTRIES.find(
      (item) => item.label.toLowerCase() === q
    );
    const match = exact ?? suggestions[0];
    if (match) {
      choose(match);
    } else {
      setSelected(null);
      setUnlisted(query.trim());
      setOpen(false);
    }
  };

  return (
    <div className={`relative w-full max-w-xl ${centered ? "mx-auto" : ""}`}>
      <form
        onSubmit={handleSubmit}
        className="flex items-stretch gap-1.5 rounded-2xl border border-hairline-bright bg-background/55 p-1.5 shadow-lifted backdrop-blur-md transition-colors duration-200 ease-out focus-within:border-primary/70"
      >
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 160)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setUnlisted(null);
          }}
          placeholder={placeholder}
          role="combobox"
          aria-controls={listboxId}
          aria-expanded={open}
          aria-autocomplete="list"
          aria-label="Enter your town or district"
          className="flex-1 bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none min-w-0"
        />
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-[13.5px] font-semibold text-primary-foreground transition-colors duration-200 ease-out hover:bg-primary/85 shrink-0 cursor-pointer"
        >
          <span>Check coverage</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </form>

      {open && suggestions.length > 0 && (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 mt-2 rounded-2xl border border-hairline-bright bg-background/95 p-1.5 shadow-lifted backdrop-blur-xl z-40 max-h-72 overflow-y-auto text-left"
        >
          {suggestions.map((entry) => (
            <li key={`${entry.slug}-${entry.label}`}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(entry);
                }}
                className="w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left hover:bg-card/70 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-foreground">
                    {entry.label}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {entry.district}
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    entry.available
                      ? "bg-success/15 text-success"
                      : "bg-card text-muted-foreground"
                  }`}
                >
                  {entry.available ? "Available" : "Coming soon"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <div
          className={`mt-3 rounded-2xl border p-4 backdrop-blur-md text-left ${
            selected.available
              ? "border-success/45 bg-background/90"
              : "border-primary/40 bg-background/90"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {selected.available ? (
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                ) : (
                  <Clock className="h-4 w-4 text-primary shrink-0" />
                )}
                <span className="text-sm font-semibold text-foreground">
                  {selected.available
                    ? `Service available in ${selected.label}`
                    : `${selected.label} — coming soon`}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {selected.district} · {selected.region}. {selected.note}
              </p>
            </div>
            <Link
              href={
                selected.available
                  ? `/contact?topic=sales&area=${encodeURIComponent(selected.slug)}`
                  : `/contact?topic=coverage&area=${encodeURIComponent(selected.slug)}`
              }
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold shrink-0 transition-colors ${
                selected.available
                  ? "bg-success text-primary-foreground hover:bg-success/90"
                  : "bg-primary text-primary-foreground hover:bg-primary/85"
              }`}
            >
              <span>
                {selected.available
                  ? "Book a free survey"
                  : "Register your location"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      {unlisted && (
        <div className="mt-3 rounded-2xl border border-hairline-strong bg-background/90 p-4 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
          <div>
            <div className="text-sm font-semibold text-foreground">
              Check &ldquo;{unlisted}&rdquo; with our team
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              We can confirm line of sight from our nearest branch.
            </p>
          </div>
          <Link
            href={`/contact?topic=coverage&area=${encodeURIComponent(unlisted)}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shrink-0"
          >
            <span>Register your location</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
