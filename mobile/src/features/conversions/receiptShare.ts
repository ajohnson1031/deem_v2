import * as Clipboard from "expo-clipboard";
import { Share } from "react-native";

import type { ConversionDto } from "@/src/lib/contracts";

import { buildReceiptText } from "./receiptText";

export type ReceiptShareResult =
  | {
      status: "shared";
    }
  | {
      status: "copied";
    }
  | {
      status: "dismissed";
    };

export async function shareReceiptText({
  conversion,
  bankLabel,
}: {
  conversion: ConversionDto | null | undefined;
  bankLabel: string | null;
}): Promise<ReceiptShareResult> {
  const text = buildReceiptText({ conversion, bankLabel });

  try {
    const result = await Share.share({
      title: "Deem Receipt",
      message: text,
    });

    if (result.action === Share.dismissedAction) {
      return { status: "dismissed" };
    }

    return { status: "shared" };
  } catch {
    await Clipboard.setStringAsync(text);

    return { status: "copied" };
  }
}
