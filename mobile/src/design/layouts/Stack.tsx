import type { PropsWithChildren } from "react";
import { View, type ViewStyle } from "react-native";

import { useTheme } from "../themes";
import type { SpaceToken } from "../tokens";

type Props = PropsWithChildren<{
  gap?: SpaceToken;
  align?: ViewStyle["alignItems"];
  justify?: ViewStyle["justifyContent"];
  style?: ViewStyle;
}>;

export function Stack({
  children,
  gap = "md",
  align = "stretch",
  justify = "flex-start",
  style,
}: Props) {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          gap: theme.spacing[gap],
          alignItems: align,
          justifyContent: justify,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
