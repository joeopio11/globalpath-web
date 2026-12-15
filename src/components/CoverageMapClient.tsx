"use client";

import { useSearchParams } from "next/navigation";
import { ACTIVE_BRANCHES } from "@/data/coverage";
import { UgandaSvgMap } from "@/components/UgandaSvgMap";

/**
 * Reads the `?branch=` query string on the client so `/coverage` builds cleanly
 * as a static export while preserving deep-links from CoverageCombobox.
 */
export function CoverageMapClient() {
  const searchParams = useSearchParams();
  const branchParam = searchParams.get("branch") ?? undefined;
  const validBranch =
    branchParam && ACTIVE_BRANCHES.some((b) => b.slug === branchParam)
      ? branchParam
      : undefined;

  return (
    <UgandaSvgMap key={validBranch ?? "all"} initialBranchSlug={validBranch} />
  );
}
