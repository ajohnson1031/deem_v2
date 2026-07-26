import type { ReactNode } from "react";
import type { PressableProps, ViewStyle } from "react-native";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "info";
export type ButtonSize = "md" | "lg";

export type ButtonProps = PressableProps & {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftAccessory?: ReactNode;
  rightAccessory?: ReactNode;
  style?: ViewStyle;
};
