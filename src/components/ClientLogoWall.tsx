import React from "react";
import Image from "next/image";
import { SITE } from "@/data/site";

export function ClientLogoWall() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {SITE.clients.map((client) => (
        <div
          key={client.name}
          className="group flex flex-col rounded-2xl overflow-hidden border border-hairline-strong bg-card/40 hover:border-primary/50 transition-colors"
        >
          <div
            className={`relative h-44 sm:h-40 w-full overflow-hidden ${
              "isLogo" in client && client.isLogo
                ? "bg-white p-3"
                : "bg-background/40"
            }`}
          >
            <Image
              src={client.image}
              alt={client.name}
              fill
              className={`${
                "isLogo" in client && client.isLogo
                  ? "object-contain p-3"
                  : `object-cover ${client.imagePosition}`
              } transition-transform duration-500 group-hover:scale-105`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
            />
            {!("isLogo" in client && client.isLogo) && (
              <div className="absolute inset-0 bg-gradient-to-t from-background/65 via-transparent to-transparent" />
            )}
          </div>
          <div className="p-3.5 sm:p-4 flex-1 flex items-center justify-center text-center">
            <span className="text-[13px] sm:text-sm font-semibold leading-snug text-foreground">
              {client.name}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
