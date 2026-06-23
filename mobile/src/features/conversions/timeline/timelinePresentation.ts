import type { ConversionTimelineItem } from "@/src/lib/contracts";

import timelineCopy from "./timelineCopy.json";

export type TimelineTone = "neutral" | "good" | "warn" | "bad";

export type TimelineMilestoneKey =
  | "KYC_VERIFIED"
  | "CONVERSION_CONFIRMED"
  | "VALUE_CAPTURE"
  | "XRP_PURCHASE"
  | "OFFRAMP"
  | "PAYOUT"
  | "BANK_ATTACHED"
  | "ACTION_REQUIRED"
  | "FAILURE"
  | "LEDGER"
  | "JOB"
  | "WARN"
  | "PROCESSING";

export type TimelinePresentationItem = {
  key: TimelineMilestoneKey;
  title: string;
  subtitle: string;
  tone: TimelineTone;
  at?: string | null;
  events: ConversionTimelineItem[];
};

type TimelineCopyEntry = {
  title: string;
  subtitle: string;
  tone: TimelineTone;
};

const COPY = timelineCopy.milestones as Record<TimelineMilestoneKey, TimelineCopyEntry>;

const MILESTONE_ORDER: TimelineMilestoneKey[] = [
  "KYC_VERIFIED",
  "CONVERSION_CONFIRMED",
  "VALUE_CAPTURE",
  "XRP_PURCHASE",
  "LEDGER",
  "OFFRAMP",
  "PAYOUT",
  "BANK_ATTACHED",
  "ACTION_REQUIRED",
  "FAILURE",
  "WARN",
  "JOB",
  "PROCESSING",
];

function asString(value: unknown) {
  return value == null ? "" : String(value);
}

function isFailureResult(result: string) {
  return result === "fail" || result === "failed" || result === "error";
}

function eventMilestoneKey(event: ConversionTimelineItem): TimelineMilestoneKey {
  const type = asString(event?.type);
  const kind = asString(event?.kind);
  const step = asString(event?.step);
  const statusTo = asString(event?.to);
  const op = asString(event?.op);
  const result = asString(event?.result).toLowerCase();

  if (
    kind === "error" ||
    kind === "job_error" ||
    type === "FAILED" ||
    type === "JOB_FAILED" ||
    statusTo === "FAILED" ||
    isFailureResult(result)
  ) {
    return "FAILURE";
  }

  if (type === "WARN") {
    return "WARN";
  }

  if (type === "JOB_COMPLETED") {
    return "JOB";
  }

  if (type === "LEDGER" || kind === "ledger") {
    return "LEDGER";
  }

  if (kind === "action" || type === "WAITING_FOR_BANK") {
    return "ACTION_REQUIRED";
  }

  if (kind === "bank" || type === "BANK_ATTACHED") {
    return "BANK_ATTACHED";
  }

  if (type === "STEP_DONE_KYC" || step === "KYC") {
    return "KYC_VERIFIED";
  }

  if (
    step === "PAYOUT" ||
    type === "STEP_DONE_PAYOUT" ||
    op === "ach_payout" ||
    statusTo === "COMPLETED"
  ) {
    return "PAYOUT";
  }

  if (
    step === "XRP_SELL" ||
    type === "STEP_DONE_XRP_SELL" ||
    op === "sell_xrp" ||
    statusTo === "OFFRAMP_PENDING" ||
    statusTo === "PAYOUT_PENDING"
  ) {
    return "OFFRAMP";
  }

  if (
    step === "XRP_BUY" ||
    type === "STEP_DONE_XRP_BUY" ||
    op === "buy_xrp" ||
    statusTo === "XRP_PURCHASE_PENDING" ||
    statusTo === "XRP_PURCHASED"
  ) {
    return "XRP_PURCHASE";
  }

  if (
    step === "VALUE_CAPTURE" ||
    type === "STEP_DONE_VALUE_CAPTURE" ||
    op === "capture_value" ||
    statusTo === "VALUE_CAPTURE_PENDING" ||
    statusTo === "VALUE_CAPTURED"
  ) {
    return "VALUE_CAPTURE";
  }

  if (
    statusTo === "USER_CONFIRMED" ||
    statusTo === "QUOTED" ||
    statusTo === "BALANCE_VERIFIED" ||
    type === "STATUS_CHANGED"
  ) {
    return "CONVERSION_CONFIRMED";
  }

  return "PROCESSING";
}

function mostRecentAt(events: ConversionTimelineItem[]) {
  return events.reduce<string | null>((latest, event) => {
    const at = event?.at ? String(event.at) : null;
    if (!at) return latest;
    if (!latest) return at;

    return new Date(at).getTime() > new Date(latest).getTime() ? at : latest;
  }, null);
}

function byMilestoneOrder(a: TimelinePresentationItem, b: TimelinePresentationItem) {
  const aIndex = MILESTONE_ORDER.indexOf(a.key);
  const bIndex = MILESTONE_ORDER.indexOf(b.key);

  if (aIndex !== bIndex) return aIndex - bIndex;

  const aTime = a.at ? new Date(a.at).getTime() : 0;
  const bTime = b.at ? new Date(b.at).getTime() : 0;

  return aTime - bTime;
}

export function buildTimelinePresentation(
  timeline: ConversionTimelineItem[],
): TimelinePresentationItem[] {
  const grouped = new Map<TimelineMilestoneKey, ConversionTimelineItem[]>();

  for (const event of timeline) {
    const key = eventMilestoneKey(event);
    const existing = grouped.get(key) ?? [];
    existing.push(event);
    grouped.set(key, existing);
  }

  return Array.from(grouped.entries())
    .map(([key, events]) => {
      const copy = COPY[key] ?? COPY.PROCESSING;

      return {
        key,
        title: copy.title,
        subtitle: copy.subtitle,
        tone: copy.tone,
        at: mostRecentAt(events),
        events,
      };
    })
    .sort(byMilestoneOrder);
}
