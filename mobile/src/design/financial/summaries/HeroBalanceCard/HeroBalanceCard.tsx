import { ChevronRight } from "lucide-react-native";
import { ActivityIndicator, Pressable, View } from "react-native";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";

import { Inline, Stack } from "../../../layouts";
import { Surface, Text } from "../../../primitives";
import { visualTokens } from "../../../tokens/visual";

import type { HeroBalanceCardProps, HeroBalanceCardTone } from "./HeroBalanceCard.types";

const ink = "#0F172A";
const labelColor = "#343434";
const secondary = "#64748B";
const surface = "#FFFFFF";
const border = "#E3E6EB";
const teal = "#14B8A6";
const error = "#EF4444";
const flatMuted = "rgba(100,116,139,0.30)";

const CHART_PATHS: Record<HeroBalanceCardTone, string> = {
  // Stays low/flat under the text column (x 0-140) and only moves in the
  // clear space to the right (x 140-270), so the line never visually
  // crosses behind the balance text — same shape for both trend directions,
  // just mirrored vertically.
  up: "M0,92 C60,92 100,90 140,88 C165,87 172,80 185,62 C198,44 205,18 270,2",
  down: "M0,40 C60,40 100,42 140,44 C165,45 172,58 185,72 C198,84 205,90 270,94",
  flat: "M0,74 C90,74 180,72 270,70",
};

function chartColor(tone: HeroBalanceCardTone) {
  if (tone === "up") return teal;
  if (tone === "down") return error;

  return flatMuted;
}

function HeroChart({ tone }: { tone: HeroBalanceCardTone }) {
  const color = chartColor(tone);
  const linePath = CHART_PATHS[tone];
  const areaPath = `${linePath} L270,96 L0,96 Z`;
  const gradientId = `hero-balance-chart-${tone}`;

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 270 96"
      preserveAspectRatio="none"
      style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
    >
      <Defs>
        <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity={tone === "flat" ? 0.12 : 0.2} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Path d={areaPath} fill={`url(#${gradientId})`} stroke="none" />
      <Path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function SkeletonLine({ width, height = 8 }: { width: number; height?: number }) {
  return (
    <View style={{ width, height, borderRadius: 999, backgroundColor: "rgba(100,116,139,0.16)" }} />
  );
}

export function HeroBalanceCard({
  label,
  primaryValue,
  primaryUnitSuffix,
  secondaryValue,
  tone,
  loading = false,
  minHeight = 118,
  labelFontSize = 13,
  primaryFontSize = 32,
  secondaryFontSize = 15,
  onPress,
  accessibilityLabel,
  style,
}: HeroBalanceCardProps) {
  return (
    <Surface
      variant="elevated"
      padding="none"
      radius="lg"
      border="default"
      style={[
        {
          minHeight,
          borderRadius: 14,
          backgroundColor: surface,
          borderColor: border,
          overflow: "hidden",
          position: "relative",
          ...visualTokens.cards.subtleShadow,
        },
        style,
      ]}
    >
      {loading ? null : <HeroChart tone={tone} />}

      <Pressable
        disabled={!onPress}
        accessibilityRole={onPress ? "button" : undefined}
        accessibilityLabel={onPress ? (accessibilityLabel ?? label) : undefined}
        onPress={onPress}
        style={{ padding: 14 }}
      >
        <Inline align="flex-start" justify="space-between" gap="sm">
          <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
            <Text
              variant="label"
              style={{ color: labelColor, fontSize: labelFontSize, fontWeight: "500" }}
            >
              {label}
            </Text>

            {loading ? (
              <Stack gap="sm" style={{ paddingTop: 6 }}>
                <SkeletonLine width={150} height={18} />
                <SkeletonLine width={108} height={15} />
              </Stack>
            ) : (
              <>
                {primaryUnitSuffix ? (
                  <Inline align="baseline" gap="xs">
                    <Text
                      variant="headingMedium"
                      style={{
                        color: ink,
                        fontSize: primaryFontSize,
                        lineHeight: Math.round(primaryFontSize * 1.18),
                        fontWeight: "800",
                        letterSpacing: -0.5,
                      }}
                    >
                      {primaryValue}
                    </Text>
                    <Text
                      variant="label"
                      style={{
                        color: secondary,
                        fontSize: Math.round(primaryFontSize * 0.38),
                        fontWeight: "700",
                        marginLeft: 2,
                      }}
                    >
                      {primaryUnitSuffix}
                    </Text>
                  </Inline>
                ) : (
                  <Text
                    variant="headingMedium"
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.82}
                    style={{
                      color: ink,
                      fontSize: primaryFontSize,
                      lineHeight: Math.round(primaryFontSize * 1.18),
                      fontWeight: "800",
                      letterSpacing: -0.4,
                    }}
                  >
                    {primaryValue}
                  </Text>
                )}

                {secondaryValue ? (
                  <Text
                    variant="label"
                    style={{ color: secondary, fontSize: secondaryFontSize, fontWeight: "600" }}
                  >
                    {secondaryValue}
                  </Text>
                ) : null}
              </>
            )}
          </Stack>

          {loading ? (
            <ActivityIndicator size="small" />
          ) : onPress ? (
            <ChevronRight size={24} strokeWidth={2.1} color={ink} />
          ) : null}
        </Inline>
      </Pressable>
    </Surface>
  );
}
