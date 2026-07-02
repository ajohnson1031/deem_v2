import type { PropsWithChildren } from "react";
import { View, type ViewStyle } from "react-native";

import { useTheme } from "../themes";
import type { SpaceToken } from "../tokens";

type Props = PropsWithChildren<{
  marginTop?: SpaceToken;
  style?: ViewStyle;
}>;

export function Section({ children, marginTop = "lg", style }: Props) {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          marginTop: theme.spacing[marginTop],
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
