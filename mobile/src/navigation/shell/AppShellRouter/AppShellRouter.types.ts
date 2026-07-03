import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";

import type { AppDestination } from "../../navigation.types";

export type AppShellRouterProps = {
  children: ReactNode;

  destinations?: readonly AppDestination[];

  title?: string;
  subtitle?: string;

  headerAccessory?: ReactNode;
  footer?: ReactNode;

  onSelectDestination?: (destination: AppDestination) => void;

  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
};
