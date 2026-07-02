import type { ReactNode } from "react";
import type { PressableProps, ViewStyle } from "react-native";

export type IconButtonVariant = "ghost" | "secondary" | "danger";
export type IconButtonSize = "md" | "lg";

export type IconButtonProps = PressableProps & {
  icon: ReactNode;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  accessibilityLabel: string;
  style?: ViewStyle;
};
