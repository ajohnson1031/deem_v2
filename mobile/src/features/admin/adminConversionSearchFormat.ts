import type { AdminConversionSearchItemDto } from "@/src/api/admin";
import { formatDateTime, formatUsd, prettifyStatus } from "@/src/lib/format";

export const ADMIN_CONVERSION_STATUS_FILTERS = [
  "all",
  "CREATED",
  "USER_CONFIRMED",
  "VALUE_CAPTURE_PENDING",
  "XRP_PURCHASE_PENDING",
  "OFFRAMP_PENDING",
  "PAYOUT_PENDING",
  "COMPLETED",
  "FAILED",
  "CANCELED",
];

export function adminSearchTitle(item: AdminConversionSearchItemDto) {
  return item.displayStatus ?? prettifyStatus(item.status);
}

export function adminSearchSubtitle(item: AdminConversionSearchItemDto) {
  const pieces = [
    item.user?.email ?? item.user?.phone ?? item.userId,
    item.giftCard?.brand ?? item.giftCard?.type,
    item.failureReason ? `Failure: ${item.failureReason}` : null,
  ].filter(Boolean);

  return pieces.join(" · ");
}

export function adminSearchAmount(item: AdminConversionSearchItemDto) {
  return formatUsd(item.netAmount?.cents ?? item.sourceAmount?.cents);
}

export function adminSearchTimestamp(item: AdminConversionSearchItemDto) {
  return formatDateTime(item.updatedAt ?? item.createdAt);
}

export function adminSearchStatusLabel(status: string) {
  return status === "all" ? "All" : prettifyStatus(status);
}
