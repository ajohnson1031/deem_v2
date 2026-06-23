import type { AdminConversionDetailDto, AdminConversionEventDto } from "@/src/api/admin";
import { formatDateTime, formatUsd, prettifyStatus } from "@/src/lib/format";

export function adminStatusLabel(conversion: AdminConversionDetailDto | null | undefined) {
  return conversion?.ui?.displayStatus ?? prettifyStatus(conversion?.status);
}

export function adminSubtitle(conversion: AdminConversionDetailDto | null | undefined) {
  return conversion?.ui?.displaySubtitle ?? "No status details available.";
}

export function adminAmountRows(conversion: AdminConversionDetailDto | null | undefined) {
  return [
    ["Source", formatUsd(conversion?.sourceAmount?.cents)],
    ["Fees", formatUsd(conversion?.fees?.cents)],
    ["Net", formatUsd(conversion?.netAmount?.cents)],
    ["XRP", conversion?.xrpAmount == null ? "—" : String(conversion.xrpAmount)],
  ] as const;
}

export function adminIdentityRows(conversion: AdminConversionDetailDto | null | undefined) {
  return [
    ["Conversion ID", conversion?.id ?? "—"],
    ["User ID", conversion?.userId ?? "—"],
    ["User email", conversion?.user?.email ?? "—"],
    ["KYC", conversion?.user?.kycStatus ?? "—"],
    ["Gift card", conversion?.giftCard?.brand ?? conversion?.giftCard?.type ?? "—"],
    ["Gift card last4", conversion?.giftCard?.last4 ?? "—"],
    ["Bank", conversion?.bankAccount?.provider ?? "—"],
    ["Bank last4", conversion?.bankAccount?.last4 ?? "—"],
    ["Quote ID", conversion?.quoteId ?? "—"],
    ["Created", formatDateTime(conversion?.createdAt)],
    ["Updated", formatDateTime(conversion?.updatedAt)],
  ] as const;
}

export function eventSummary(event: AdminConversionEventDto) {
  return `${event.type} · ${formatDateTime(event.createdAt)}`;
}
