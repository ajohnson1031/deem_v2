import type { PropsWithChildren } from "react";
import { ScrollView, type ScrollViewProps, type ViewStyle } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { visualTokens } from "../tokens/visual";
import { useTheme } from "../themes";

type Props = PropsWithChildren<
  ScrollViewProps & {
    contentStyle?: ViewStyle;
  }
>;

export function ScrollPage({ children, contentStyle, ...props }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const backgroundColor = visualTokens.screen.background;

  return (
    <SafeAreaView
      edges={["top", "left", "right", "bottom"]}
      style={{
        flex: 1,
        backgroundColor,
      }}
    >
      <ScrollView
        {...props}
        style={[
          {
            flex: 1,
            backgroundColor,
          },
          props.style,
        ]}
        contentContainerStyle={[
          {
            paddingHorizontal: theme.spacing.lg,
            paddingTop: theme.spacing.lg,
            paddingBottom: insets.bottom + theme.spacing.xl,
            flexGrow: 1,
            backgroundColor,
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
