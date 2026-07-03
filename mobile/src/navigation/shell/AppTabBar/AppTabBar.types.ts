import type { StyleProp, ViewStyle } from "react-native";

import type { AppDestination, BottomNavDestinationKey } from "../../navigation.types";

export type AppTabBarProps = {
  destinations: readonly AppDestination[];
  activeKey: BottomNavDestinationKey;
  onSelect?: (destination: AppDestination) => void;
  style?: StyleProp<ViewStyle>;
};
