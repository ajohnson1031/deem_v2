import type { AdminConversionEventDto, AdminEventCategory } from "@/src/api/admin";
import { formatDateTime } from "@/src/lib/format";

export const ADMIN_EVENT_FILTERS: Array<AdminEventCategory | "all"> = [
  "all",
  "status",
  "provider",
  "ledger",
  "action",
  "admin",
  "error",
  "job",
  "step",
  "misc",
];

export function adminEventCategoryLabel(category: AdminEventCategory | "all") {
  if (category === "all") return "All";
  if (category === "status") return "Status";
  if (category === "provider") return "Provider";
  if (category === "ledger") return "Ledger";
  if (category === "action") return "Action";
  if (category === "admin") return "Admin";
  if (category === "error") return "Errors";
  if (category === "job") return "Jobs";
  if (category === "step") return "Steps";

  return "Misc";
}

export function adminEventTitle(event: AdminConversionEventDto) {
  const category = event.category ? adminEventCategoryLabel(event.category) : "Event";

  return `${category}: ${event.type}`;
}

export function adminEventSubtitle(event: AdminConversionEventDto) {
  const parts = [
    event.provider ? `Provider ${event.provider}` : null,
    event.op ? `Op ${event.op}` : null,
    event.result ? `Result ${event.result}` : null,
    event.providerRef ? `Ref ${event.providerRef}` : null,
    event.reason ? `Reason ${event.reason}` : null,
  ].filter(Boolean);

  if (parts.length) return parts.join(" · ");

  return formatDateTime(event.createdAt);
}

export function adminEventSummaryCount(summary: Partial<Record<AdminEventCategory, number>>) {
  const total = Object.values(summary).reduce((acc, value) => acc + (value ?? 0), 0);

  return `${total} event${total === 1 ? "" : "s"}`;
}
