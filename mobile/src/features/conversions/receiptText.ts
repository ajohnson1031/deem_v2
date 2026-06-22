import type { ConversionDto } from "@/src/lib/contracts";
import { formatDateTime, formatUsd, prettifyStatus } from "@/src/lib/format";

export function buildReceiptText({
  conversion,
  bankLabel,
}: {
  conversion: ConversionDto | null | undefined;
  bankLabel: string | null;
}) {
  return [
    "Deem Receipt",
    "",
    `Receipt ID: ${conversion?.id ?? "—"}`,
    `Status: ${prettifyStatus(conversion?.status)}`,
    `Source: ${formatUsd(conversion?.sourceAmount?.cents)}`,
    `Fees: ${formatUsd(conversion?.fees?.cents)}`,
    `Net: ${formatUsd(conversion?.netAmount?.cents)}`,
    `XRP: ${typeof conversion?.xrpAmount === "number" ? conversion.xrpAmount : "—"}`,
    `Destination: ${bankLabel ?? "Not attached"}`,
    `Created: ${formatDateTime(conversion?.createdAt)}`,
    `Updated: ${formatDateTime(conversion?.updatedAt)}`,
  ].join("\n");
}
