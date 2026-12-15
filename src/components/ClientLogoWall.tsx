import React from "react";
import { GraduationCap, Hospital } from "lucide-react";
import { SITE } from "@/data/site";

export function ClientLogoWall() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
      {SITE.clients.map((client) => (
        <div
          key={client.name}
          className="flex flex-col items-center justify-center text-center rounded-2xl border border-hairline-strong bg-card/40 p-5 sm:p-6 gap-3 min-h-[144px] hover:border-primary/50 transition-colors"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/12 text-primary shrink-0">
            {client.kind === "school" ? (
              <GraduationCap className="h-5 w-5" />
            ) : (
              <Hospital className="h-5 w-5" />
            )}
          </span>
          <span className="text-sm font-semibold leading-snug text-foreground">
            {client.name}
          </span>
        </div>
      ))}
    </div>
  );
}
