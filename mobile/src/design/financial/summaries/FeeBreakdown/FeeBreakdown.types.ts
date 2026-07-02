import type { ViewStyle } from "react-native";

export type FeeBreakdownRow = {
  label: string;
  value: string;
  helperText?: string;
  tone?: "neutral" | "positive" | "negative" | "muted";
};

export type FeeBreakdownTotal = {
  label: string;
  value: string;
  helperText?: string;
};

export type FeeBreakdownProps = {
  title?: string;
  rows: FeeBreakdownRow[];
  total?: FeeBreakdownTotal;
  style?: ViewStyle;
};
