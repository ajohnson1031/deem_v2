import type { ConversionTimelineItem } from "@/src/lib/contracts";

function readValue(source: unknown, key: string): string | null {
  if (!source || typeof source !== "object") return null;

  const value = (source as Record<string, unknown>)[key];

  if (value == null || value === "") return null;

  return String(value);
}

export function firstTimelineValue(events: ConversionTimelineItem[], key: string) {
  for (const event of events) {
    const direct = readValue(event, key);
    if (direct) return direct;

    const details = readValue(event.details, key);
    if (details) return details;

    const payload = readValue(event.payload, key);
    if (payload) return payload;
  }

  return null;
}

export function firstFailureReason(events: ConversionTimelineItem[]) {
  return (
    firstTimelineValue(events, "reason") ??
    firstTimelineValue(events, "error") ??
    firstTimelineValue(events, "message") ??
    firstTimelineValue(events, "msg")
  );
}

export function firstProviderRef(events: ConversionTimelineItem[]) {
  return firstTimelineValue(events, "providerRef");
}

export function eventCountLabel(count: number) {
  return `${count} event${count === 1 ? "" : "s"}`;
}
