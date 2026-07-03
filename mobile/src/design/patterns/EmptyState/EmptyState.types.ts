import type { ReactNode } from "react";
import type { ViewStyle } from "react-native";

import type { IconName } from "../../icons";

export type EmptyStateProps = {
  icon?: IconName;
  title: string;
  description?: string;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  style?: ViewStyle;
};
