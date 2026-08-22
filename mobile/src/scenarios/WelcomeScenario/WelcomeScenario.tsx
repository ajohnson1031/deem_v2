import { useEffect, useMemo, useRef } from "react";
import {
  Pressable,
  ScrollView,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";
import { Banknote, CreditCard, DollarSign } from "lucide-react-native";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";

import { Button, Inline, Stack, Text } from "@/src/design";
import type { WelcomePageKey } from "@/src/screens/welcome";

import type { WelcomeScenarioProps } from "./WelcomeScenario.types";

const ink = "#0F172A";
const secondary = "#64748B";
const teal = "#14B8A6";
const border = "#E3E6EB";

const pageIcon: Record<WelcomePageKey, typeof CreditCard> = {
  cards: CreditCard,
  convert: DollarSign,
  cashout: Banknote,
};

// Matches each welcome page's illustration gradient exactly as specced —
// react-native View doesn't support CSS linear-gradient, so this mirrors
// the same react-native-svg approach already used for provider marks
// (see src/features/conversions/ProviderMark.tsx).
const pageGradient: Record<WelcomePageKey, [string, string]> = {
  cards: ["#0F2A3D", "#123B45"],
  convert: ["#1E2A8A", "#3A5CE0"],
  cashout: ["#0D9488", "#14B8A6"],
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function IllustrationTile({ pageKey }: { pageKey: WelcomePageKey }) {
  const Icon = pageIcon[pageKey];
  const [start, end] = pageGradient[pageKey];
  const size = 120;

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: 32,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 28,
      }}
    >
      <Svg width={size} height={size} style={{ position: "absolute" }}>
        <Defs>
          <LinearGradient id={`welcome-${pageKey}`} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={start} />
            <Stop offset="1" stopColor={end} />
          </LinearGradient>
        </Defs>
        <Rect x={0} y={0} width={size} height={size} fill={`url(#welcome-${pageKey})`} />
      </Svg>
      <Icon size={48} strokeWidth={2} color="#FFFFFF" />
    </View>
  );
}

function WelcomeDots({
  count,
  activeIndex,
  onSelect,
}: {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <Inline align="center" justify="center" gap="xs">
      {Array.from({ length: count }).map((_, index) => (
        <Pressable
          key={index}
          accessibilityRole="button"
          hitSlop={8}
          onPress={() => onSelect(index)}
        >
          <View
            style={{
              width: index === activeIndex ? 18 : 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: index === activeIndex ? teal : border,
            }}
          />
        </Pressable>
      ))}
    </Inline>
  );
}

export function WelcomeScenario({ model, onChangeIndex, onNext, onSkip }: WelcomeScenarioProps) {
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ScrollView>(null);
  const pageWidth = useMemo(() => Math.max(width, 1), [width]);

  // Keeps the scroll position in sync whenever activeIndex changes for any
  // reason — a dot tap, or the "Next" button — not just a swipe gesture.
  useEffect(() => {
    scrollRef.current?.scrollTo({ x: model.activeIndex * pageWidth, animated: true });
  }, [model.activeIndex, pageWidth]);

  function onMomentumScrollEnd(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
    onChangeIndex(clamp(nextIndex, 0, model.pages.length - 1));
  }

  return (
    <Stack style={{ flex: 1 }}>
      <Inline justify="flex-end" style={{ paddingHorizontal: 18, paddingTop: 4 }}>
        <Pressable accessibilityRole="button" onPress={onSkip} hitSlop={12}>
          <Text variant="label" style={{ color: secondary, fontSize: 12.5, fontWeight: "700" }}>
            Skip
          </Text>
        </Pressable>
      </Inline>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        style={{ flex: 1 }}
      >
        {model.pages.map((page) => (
          <Stack
            key={page.key}
            align="center"
            justify="center"
            style={{ width: pageWidth, paddingHorizontal: 32 }}
          >
            <IllustrationTile pageKey={page.key} />
            <Text
              variant="headingMedium"
              align="center"
              style={{ color: ink, fontSize: 21, lineHeight: 27 }}
            >
              {page.title}
            </Text>
            <Text
              variant="bodySmall"
              align="center"
              style={{ color: secondary, fontSize: 13.5, marginTop: 10, maxWidth: 270 }}
            >
              {page.body}
            </Text>
          </Stack>
        ))}
      </ScrollView>

      <Stack align="center" style={{ paddingVertical: 18 }}>
        <WelcomeDots
          count={model.pages.length}
          activeIndex={model.activeIndex}
          onSelect={onChangeIndex}
        />
      </Stack>

      <Stack style={{ paddingHorizontal: 24, paddingBottom: 28, paddingTop: 8 }}>
        <Button onPress={onNext} fullWidth>
          {model.nextLabel}
        </Button>
      </Stack>
    </Stack>
  );
}
