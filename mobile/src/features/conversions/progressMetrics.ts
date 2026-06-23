import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";

import progressMetricsCopy from "./progressMetricsCopy.json";

export type ProgressTone = "neutral" | "good" | "warn" | "bad";

type ProgressCopyEntry = {
  percent: number;
  headline: string;
  tone: ProgressTone;
};

const STATUS_PROGRESS = progressMetricsCopy.status as Record<string, ProgressCopyEntry>;

const DEFAULT_PROGRESS = progressMetricsCopy.special.default as ProgressCopyEntry;

const WAITING_FOR_BANK_COPY = progressMetricsCopy.special.waitingForBank as Pick<
  ProgressCopyEntry,
  "headline" | "tone"
>;

function isWaitingForBank(
  conversion: ConversionDto | null | undefined,
  timeline: ConversionTimelineItem[],
) {
  return (
    timeline.some((event) => event?.type === "WAITING_FOR_BANK") ||
    conversion?.requiresBank === true ||
    conversion?.nextAction === "LINK_BANK"
  );
}

function getStatusEntry(conversion: ConversionDto | null | undefined): ProgressCopyEntry {
  if (!conversion?.status) return DEFAULT_PROGRESS;

  return STATUS_PROGRESS[conversion.status] ?? DEFAULT_PROGRESS;
}

export function getProgressPercent(conversion: ConversionDto | null | undefined): number {
  if (typeof conversion?.percentComplete === "number") {
    return conversion.percentComplete;
  }

  if (typeof conversion?.processingPercent === "number") {
    return conversion.processingPercent;
  }

  return getStatusEntry(conversion).percent;
}

export function getProgressHeadline(
  conversion: ConversionDto | null | undefined,
  timeline: ConversionTimelineItem[],
): string {
  if (isWaitingForBank(conversion, timeline)) {
    return conversion?.displayStatus ?? WAITING_FOR_BANK_COPY.headline;
  }

  return conversion?.displayStatus ?? getStatusEntry(conversion).headline;
}

export function getProgressTone(
  conversion: ConversionDto | null | undefined,
  timeline: ConversionTimelineItem[] = [],
): ProgressTone {
  if (isWaitingForBank(conversion, timeline)) {
    return WAITING_FOR_BANK_COPY.tone;
  }

  if (conversion?.status === "COMPLETED") return "good";
  if (conversion?.status === "FAILED") return "bad";
  if (conversion?.status === "CANCELED") return "warn";

  return getStatusEntry(conversion).tone;
}
