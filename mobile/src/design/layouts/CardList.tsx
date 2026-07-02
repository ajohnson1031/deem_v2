import type { PropsWithChildren } from "react";
import { View, type ViewStyle } from "react-native";

import { useTheme } from "../themes";
import type { SpaceToken } from "../tokens";

type Props = PropsWithChildren<{
  gap?: SpaceToken;
  style?: ViewStyle;
}>;

export function CardList({ children, gap = "md", style }: Props) {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          gap: theme.spacing[gap],
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
