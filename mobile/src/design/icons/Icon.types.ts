import type { ComponentType } from "react";
import type { ColorValue, ViewStyle } from "react-native";

export type IconName =
  | "activity"
  | "add"
  | "arrowLeft"
  | "arrowRight"
  | "bank"
  | "card"
  | "check"
  | "chevronDown"
  | "chevronRight"
  | "close"
  | "clock"
  | "convert"
  | "error"
  | "filter"
  | "help"
  | "home"
  | "info"
  | "loader"
  | "menu"
  | "notification"
  | "pending"
  | "profile"
  | "receipt"
  | "scan"
  | "search"
  | "security"
  | "settings"
  | "success"
  | "wallet"
  | "warning";

export type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

export type IconColor =
  | "primary"
  | "secondary"
  | "tertiary"
  | "inverse"
  | "accent"
  | "financial"
  | "success"
  | "warning"
  | "error"
  | "pending"
  | "processing";

export type IconWeight = "regular" | "bold";

export type LucideIconComponent = ComponentType<{
  size?: number;
  color?: ColorValue;
  strokeWidth?: number;
}>;

export type IconProps = {
  name: IconName;
  size?: IconSize;
  color?: IconColor;
  weight?: IconWeight;
  accessibilityLabel?: string;
  decorative?: boolean;
  style?: ViewStyle;
};
