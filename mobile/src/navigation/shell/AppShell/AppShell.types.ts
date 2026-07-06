import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";

import type { AppDestination, BottomNavDestinationKey } from "../../navigation.types";

export type AppShellProps = {
  title: string;
  subtitle?: string;
  showHeader?: boolean;

  destinations: readonly AppDestination[];
  activeKey: BottomNavDestinationKey;

  children: ReactNode;

  headerAccessory?: ReactNode;
  footer?: ReactNode;

  onSelectDestination?: (destination: AppDestination) => void;

  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
};
