import React from "react";
import type { Metadata } from "next";
import { PackagesExperience } from "@/components/PackagesExperience";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Unlimited data, one flat price in Uganda. BRONZE to PLATINUM and CUSTOM packages.",
};

export default function PackagesPage() {
  return (
    <div className="flex flex-col">
      <PackagesExperience />
    </div>
  );
}
