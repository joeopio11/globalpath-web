import React from "react";
import Image from "next/image";
import { SITE } from "@/data/site";

export function ClientLogoWall() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
      {SITE.clients.map((client) => (
        <div
          key={client.name}
          className="relative h-28 sm:h-32 w-full rounded-2xl overflow-hidden border border-hairline-strong bg-white"
        >
          <Image
            src={client.logo}
            alt={client.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 50vw, 200px"
          />
        </div>
      ))}
    </div>
  );
}
