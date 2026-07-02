import type { PropsWithChildren } from "react";
import { View, type ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../themes";

type Props = PropsWithChildren<{
  style?: ViewStyle;
  contentStyle?: ViewStyle;
}>;

export function Screen({ children, style, contentStyle }: Props) {
  const theme = useTheme();

  return (
    <SafeAreaView
      edges={["top", "left", "right", "bottom"]}
      style={[
        {
          flex: 1,
          backgroundColor: theme.colors.surface.primary,
        },
        style,
      ]}
    >
      <View
        style={[
          {
            flex: 1,
            paddingHorizontal: theme.spacing.lg,
            paddingTop: theme.spacing.lg,
          },
          contentStyle,
        ]}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}
