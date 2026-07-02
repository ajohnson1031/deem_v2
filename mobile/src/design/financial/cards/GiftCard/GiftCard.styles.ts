import type { DesignTheme } from "../../../themes";

import type { GiftCardNetwork } from "./GiftCard.types";

export function getGiftCardAccent(theme: DesignTheme, network: GiftCardNetwork) {
  if (network === "visa") return theme.colors.accent.financial;
  if (network === "mastercard") return theme.colors.status.warning;
  if (network === "amex") return theme.colors.status.processing;
  if (network === "discover") return theme.colors.status.error;
  if (network === "store") return theme.colors.accent.primary;

  return theme.colors.text.secondary;
}
