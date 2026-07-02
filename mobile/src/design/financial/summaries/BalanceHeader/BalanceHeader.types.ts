import type { ReactNode } from "react";
import type { ViewStyle } from "react-native";

export type BalanceHeaderProps = {
  title: string;
  primaryValue: string;
  secondaryValue?: string;
  trend?: string;
  meta?: string;
  action?: ReactNode;
  style?: ViewStyle;
};
