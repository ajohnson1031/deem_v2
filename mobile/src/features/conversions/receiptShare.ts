import * as Clipboard from "expo-clipboard";
import { Share } from "react-native";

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

  try {
    await Share.share({
      title: "Deem Receipt",
      message: text,
    });

    return true;
  } catch {
    await Clipboard.setStringAsync(text);

    return true;
  }
}
