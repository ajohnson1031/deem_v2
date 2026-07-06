import type { ConversionDto } from "@/src/lib/contracts";
import { formatDateTime, formatUsd, prettifyStatus } from "@/src/lib/format";

function formatXrpAmount(value?: number | null) {
  if (typeof value !== "number") return "— XRP";

  return `${value.toLocaleString(undefined, {
    maximumFractionDigits: 6,
  })} XRP`;
}

function formatReceiptDate(conversion: ConversionDto | null | undefined) {
  return conversion?.completedAt ?? conversion?.updatedAt ?? conversion?.createdAt ?? null;
}

export function buildReceiptText({
  conversion,
  bankLabel,
}: {
  conversion: ConversionDto | null | undefined;
  bankLabel: string | null;
}) {
  const source = formatUsd(conversion?.sourceAmount?.cents);
  const fees = formatUsd(conversion?.fees?.cents);
  const net = formatUsd(conversion?.netAmount?.cents);
  const xrp = formatXrpAmount(conversion?.xrpAmount);
  const receiptId = conversion?.id ?? "—";
  const status = prettifyStatus(conversion?.status);
  const destination = bankLabel ?? "XRP Wallet";
  const date = formatDateTime(formatReceiptDate(conversion));

  return [
    "Deem Receipt",
    "Gift card → XRP conversion",
    "",
    `${xrp} received`,
    `${net} net value`,
    "",
    "Receipt Details",
    `Status: ${status}`,
    `From: Gift Card • ${source}`,
    `To: ${destination}`,
    `Date: ${date}`,
    `Transaction ID: ${receiptId}`,
    "",
    "Conversion Summary",
    `Source amount: ${source}`,
    `Processing fee: ${fees}`,
    `Net amount: ${net}`,
    `XRP amount: ${xrp}`,
    "",
    "Keep this receipt for your records.",
  ].join("\n");
}
