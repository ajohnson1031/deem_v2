import { View } from "react-native";

import { useTheme } from "../../themes";

import type { DividerProps } from "./Divider.types";

export function Divider({ inset = false, spacing = "md", style }: DividerProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          height: 1,
          backgroundColor: theme.colors.border.default,
          marginVertical: theme.spacing[spacing],
          marginLeft: inset ? theme.spacing.lg : 0,
        },
        style,
      ]}
    />
  );
}
