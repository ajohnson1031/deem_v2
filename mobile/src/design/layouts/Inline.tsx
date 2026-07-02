import type { PropsWithChildren } from "react";
import { View, type ViewStyle } from "react-native";

import { useTheme } from "../themes";
import type { SpaceToken } from "../tokens";

type Props = PropsWithChildren<{
  gap?: SpaceToken;
  align?: ViewStyle["alignItems"];
  justify?: ViewStyle["justifyContent"];
  wrap?: boolean;
  style?: ViewStyle;
}>;

export function Inline({
  children,
  gap = "sm",
  align = "center",
  justify = "flex-start",
  wrap = false,
  style,
}: Props) {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          flexDirection: "row",
          flexWrap: wrap ? "wrap" : "nowrap",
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
