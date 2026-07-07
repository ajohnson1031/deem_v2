import type { ReactNode } from "react";
import { ScrollView, type StyleProp, type ViewStyle } from "react-native";

import { visualTokens } from "@/src/design/tokens/visual";

export type ScrollableScreenProps = {
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function ScrollableScreen({ children, contentContainerStyle }: ScrollableScreenProps) {
  const backgroundColor = visualTokens.screen.background;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor }}
      contentContainerStyle={[
        {
          flexGrow: 1,
          backgroundColor,
          paddingBottom: 32,
        },
        contentContainerStyle,
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}
