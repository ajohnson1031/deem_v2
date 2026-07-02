import type { ReactNode } from "react";
import type { ViewStyle } from "react-native";

export type WalletCardProps = {
  title?: string;
  fiatValue: string;
  cryptoValue: string;
  subtitle?: string;
  trendLabel?: string;
  action?: ReactNode;
  style?: ViewStyle;
};
