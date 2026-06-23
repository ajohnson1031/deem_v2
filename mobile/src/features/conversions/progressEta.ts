import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";

import etaCopy from "./progressEtaCopy.json";

const ETA_COPY = etaCopy as Record<string, string>;

function formatEstimatedMinutes(minutes: number) {
  if (minutes <= 0) return "Less than 1 minute";
  if (minutes === 1) return "About 1 minute";

  return `${minutes} minutes`;
}

export function getProgressEta(
  conversion: ConversionDto | null | undefined,
  timeline: ConversionTimelineItem[] = [],
): string | null {
  if (!conversion?.status) {
    return null;
  }

  const waitingForBank =
    timeline.some((event) => event?.type === "WAITING_FOR_BANK") ||
    conversion?.requiresBank === true ||
    conversion?.nextAction === "LINK_BANK";

  if (waitingForBank) {
    return null;
  }

  if (typeof conversion.estimatedCompletionMinutes === "number") {
    return formatEstimatedMinutes(conversion.estimatedCompletionMinutes);
  }

  return ETA_COPY[conversion.status] ?? null;
}

export function requiresUserAction(
  conversion: ConversionDto | null | undefined,
  timeline: ConversionTimelineItem[] = [],
): boolean {
  return (
    timeline.some((event) => event?.type === "WAITING_FOR_BANK") ||
    conversion?.requiresBank === true ||
    conversion?.nextAction === "LINK_BANK"
  );
}
