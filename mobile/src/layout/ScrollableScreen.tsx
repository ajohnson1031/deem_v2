import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type DependencyList,
  type ReactNode,
} from "react";
import {
  ScrollView,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { visualTokens } from "@/src/design/tokens/visual";

type ScreenStickyHeaderSetter = (header: ReactNode | null) => void;

const ScreenStickyHeaderContext = createContext<ScreenStickyHeaderSetter | null>(null);

export type ScrollableScreenProps = {
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function useScreenStickyHeader(header: ReactNode | null, deps: DependencyList) {
  const setStickyHeader = useContext(ScreenStickyHeaderContext);

  useEffect(() => {
    if (!setStickyHeader) return undefined;

    setStickyHeader(header);

    return () => {
      setStickyHeader(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function ScrollableScreen({ children, contentContainerStyle }: ScrollableScreenProps) {
  const backgroundColor = visualTokens.screen.background;
  const [stickyHeader, setStickyHeader] = useState<ReactNode | null>(null);
  const [stickyHeaderHeight, setStickyHeaderHeight] = useState(0);

  const stickyHeaderSetter = useMemo<ScreenStickyHeaderSetter>(() => setStickyHeader, []);

  function onStickyHeaderLayout(event: LayoutChangeEvent) {
    const nextHeight = Math.ceil(event.nativeEvent.layout.height);

    setStickyHeaderHeight((currentHeight) =>
      Math.abs(currentHeight - nextHeight) > 1 ? nextHeight : currentHeight,
    );
  }

  const hasStickyHeader = Boolean(stickyHeader);
  const stickyOffset = hasStickyHeader ? stickyHeaderHeight + visualTokens.screen.sectionGap : 0;

  return (
    <ScreenStickyHeaderContext.Provider value={stickyHeaderSetter}>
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
    </ScreenStickyHeaderContext.Provider>
  );
}
