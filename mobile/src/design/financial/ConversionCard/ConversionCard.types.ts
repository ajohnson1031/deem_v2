import type { ReactNode } from "react";
import type { ViewStyle } from "react-native";

export type ConversionCardTone =
  | "success"
  | "warning"
  | "error"
  | "pending"
  | "processing"
  | "neutral";

export type ConversionCardProps = {
  title: string;
  subtitle?: string;
  amountLabel?: string;
  statusLabel: string;
  tone?: ConversionCardTone;
  timestampLabel?: string;
  action?: ReactNode;
  style?: ViewStyle;
};
