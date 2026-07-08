import type { ReactNode } from "react";
import {
  ScrollView,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { visualTokens } from "@/src/design/tokens/visual";

export type ScrollableScreenProps = {
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  stickyHeader?: ReactNode;
};

export function ScrollableScreen({
  children,
  contentContainerStyle,
  stickyHeader,
}: ScrollableScreenProps) {
  const backgroundColor = visualTokens.screen.background;
  const hasStickyHeader = Boolean(stickyHeader);
  const stickyOffset = hasStickyHeader ? visualTokens.screen.paddingTop + 72 : 0;

  function onStickyHeaderLayout(_event: LayoutChangeEvent) {
    // Reserved for future measured offsets. Do not store child-created JSX in state.
  }

  return (
    <View style={{ flex: 1, backgroundColor }}>
      {hasStickyHeader ? (
        <View
          onLayout={onStickyHeaderLayout}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 20,
            elevation: 20,
            backgroundColor,
            paddingTop: visualTokens.screen.paddingTop,
            paddingBottom: 12,
            borderBottomWidth: 1,
            borderBottomColor: "rgba(226,232,240,0.72)",
          }}
        >
          {stickyHeader}
        </View>
      ) : null}

      <ScrollView
        style={{ flex: 1, backgroundColor }}
        contentContainerStyle={[
          {
            flexGrow: 1,
            backgroundColor,
            paddingTop: stickyOffset,
            paddingBottom: 32,
          },
          contentContainerStyle,
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </View>
  );
}
