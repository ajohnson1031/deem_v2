import type { ReactNode } from "react";
import type { PressableProps, ViewStyle } from "react-native";

export type ChipTone = "neutral" | "primary" | "success" | "warning" | "error";

export type ChipProps = PressableProps & {
  children: ReactNode;
  selected?: boolean;
  tone?: ChipTone;
  style?: ViewStyle;
  disabled?: boolean;
};
