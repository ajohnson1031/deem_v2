import * as Clipboard from "expo-clipboard";
import * as Sharing from "expo-sharing";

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

  const available = await Sharing.isAvailableAsync();

  return {
    copied: true,
    canOpenNativeShare: available,
    text,
  };
}
