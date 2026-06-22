import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";

import etaCopy from "./progressEtaCopy.json";

const ETA_COPY = etaCopy as Record<string, string>;

export function getProgressEta(
  conversion: ConversionDto | null | undefined,
  timeline: ConversionTimelineItem[] = [],
): string | null {
  if (!conversion?.status) {
    return null;
  }

  const waitingForBank =
    timeline.some((event) => event?.type === "WAITING_FOR_BANK") ||
    conversion?.requiresBank === true;

  if (waitingForBank) {
    return null;
  }

  return ETA_COPY[conversion.status] ?? null;
}

export function requiresUserAction(
  conversion: ConversionDto | null | undefined,
  timeline: ConversionTimelineItem[] = [],
): boolean {
  return (
    timeline.some((event) => event?.type === "WAITING_FOR_BANK") ||
    conversion?.requiresBank === true
  );
}
