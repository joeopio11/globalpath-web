"use client";

import React, { useMemo, useState } from "react";
import { Plus, X } from "lucide-react";
import { FAQ_CATEGORIES, FAQS, FaqCategory } from "@/data/support";

interface FaqAccordionProps {
  variant?: "home" | "full";
}

export function FaqAccordion({ variant = "home" }: FaqAccordionProps) {
  const [category, setCategory] = useState<FaqCategory>("All");
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const items = useMemo(() => {
    if (variant === "home") {
      return FAQS.filter((item) => item.featuredOnHome);
    }
    if (category === "All") return FAQS;
    return FAQS.filter((item) => item.category === category);
  }, [variant, category]);

  return (
    <div className="space-y-6">
      {variant === "full" && (
        <div className="flex flex-wrap gap-2">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                const first =
                  cat === "All"
                    ? FAQS[0]
                    : FAQS.find((f) => f.category === cat);
                if (first) setOpenId(first.id);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                category === cat
                  ? "bg-primary text-primary-foreground"
                  : "border border-hairline-strong bg-card/40 text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="border-t border-hairline">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="border-b border-hairline">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? "" : item.id)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer group"
              >
                <span className="text-base sm:text-[17px] font-semibold text-foreground group-hover:text-primary transition-colors">
                  {item.question}
                </span>
                <span className="text-muted-foreground group-hover:text-primary shrink-0">
                  {isOpen ? (
                    <X className="h-4 w-4 text-primary" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="pb-5 text-sm leading-relaxed text-muted-foreground pr-8">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
