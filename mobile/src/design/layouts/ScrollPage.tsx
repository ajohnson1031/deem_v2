import type { PropsWithChildren } from "react";
import { ScrollView, type ScrollViewProps, type ViewStyle } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "../themes";

type Props = PropsWithChildren<
  ScrollViewProps & {
    contentStyle?: ViewStyle;
  }
>;

export function ScrollPage({ children, contentStyle, ...props }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView
      edges={["top", "left", "right", "bottom"]}
      style={{
        flex: 1,
        backgroundColor: theme.colors.surface.primary,
      }}
    >
      <ScrollView
        {...props}
        style={[{ flex: 1 }, props.style]}
        contentContainerStyle={[
          {
            paddingHorizontal: theme.spacing.lg,
            paddingTop: theme.spacing.lg,
            paddingBottom: insets.bottom + theme.spacing.xl,
            flexGrow: 1,
          },
          contentStyle,
          props.contentContainerStyle,
        ]}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
