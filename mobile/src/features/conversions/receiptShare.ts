import * as Clipboard from "expo-clipboard";

import type { ConversionDto } from "@/src/lib/contracts";

import { buildReceiptText } from "./receiptText";

export async function shareReceiptText({
  conversion,
  bankLabel,
}: {
  conversion: ConversionDto | null | undefined;
  bankLabel: string | null;
}) {
  const text = buildReceiptText({ conversion, bankLabel });

  await Clipboard.setStringAsync(text);

  return true;
}
