import type { ReactNode } from "react";
import type { ViewStyle } from "react-native";

export type ErrorStateProps = {
  title?: string;
  description?: string;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  style?: ViewStyle;
};
