import type { ReactNode } from "react";
import type { ViewStyle } from "react-native";

export type BadgeTone =
  | "neutral"
  | "success"
  | "warning"
  | "error"
  | "pending"
  | "processing"
  | "info";

export type BadgeSize = "sm" | "md";

export type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  size?: BadgeSize;
  style?: ViewStyle;
};
