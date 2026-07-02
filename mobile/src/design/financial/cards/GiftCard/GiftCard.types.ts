import type { ReactNode } from "react";
import type { ViewStyle } from "react-native";

export type GiftCardNetwork = "visa" | "mastercard" | "amex" | "discover" | "store" | "unknown";

export type GiftCardProps = {
  brand: string;
  last4?: string;
  balanceLabel?: string;
  network?: GiftCardNetwork;
  statusLabel?: string;
  action?: ReactNode;
  style?: ViewStyle;
};
