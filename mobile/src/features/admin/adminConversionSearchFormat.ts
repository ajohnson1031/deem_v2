import type {
  AdminConversionDateRangeFilter,
  AdminConversionFailureFilter,
  AdminConversionProviderFilter,
  AdminConversionSearchItemDto,
} from "@/src/api/admin";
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

export const ADMIN_CONVERSION_PROVIDER_FILTERS: AdminConversionProviderFilter[] = [
  "all",
  "giftcard",
  "crypto",
  "payout",
];

export const ADMIN_CONVERSION_FAILURE_FILTERS: AdminConversionFailureFilter[] = [
  "all",
  "failed_only",
  "non_failed",
];

export const ADMIN_CONVERSION_DATE_RANGE_FILTERS: AdminConversionDateRangeFilter[] = [
  "all",
  "today",
  "last_7_days",
  "last_30_days",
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

export function adminProviderFilterLabel(provider: AdminConversionProviderFilter) {
  if (provider === "all") return "All providers";
  if (provider === "giftcard") return "Gift card";
  if (provider === "crypto") return "Crypto";

  return "Payout";
}

export function adminFailureFilterLabel(failure: AdminConversionFailureFilter) {
  if (failure === "all") return "All outcomes";
  if (failure === "failed_only") return "Failed only";

  return "Hide failed";
}

export function adminDateRangeFilterLabel(dateRange: AdminConversionDateRangeFilter) {
  if (dateRange === "all") return "All dates";
  if (dateRange === "today") return "Today";
  if (dateRange === "last_7_days") return "Last 7 days";

  return "Last 30 days";
}
