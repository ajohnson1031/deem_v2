import { ActivityIndicator, Pressable, View } from "react-native";
import {
  ArrowDown,
  CheckCircle2,
  CreditCard,
  Plus,
  RefreshCcw,
  ScanLine,
} from "lucide-react-native";

import { Button, ConversionCard, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";

import type { HomeQuickAction } from "@/src/screens/home";
import type { HomeScenarioProps } from "./HomeScenario.types";

const avatarSize = 48;
const quickActionMinHeight = 76;
const quickActionIconSize = 42;
const heroMinHeight = 184;
const homeTopPadding = visualTokens.screen.paddingTop - 6;

const heroChartBars = [26, 38, 32, 52, 42, 68, 58];
const heroChartLineSegments = [
  { left: 24, top: 78, width: 34, rotate: "-20deg" },
  { left: 55, top: 66, width: 36, rotate: "12deg" },
  { left: 88, top: 69, width: 40, rotate: "-24deg" },
  { left: 124, top: 56, width: 38, rotate: "14deg" },
  { left: 158, top: 59, width: 42, rotate: "-25deg" },
];

const homeInk = "#0F172A";
const homeMuted = "#64748B";
const homeBorder = "#E2E8F0";
const homeSurface = "#FFFFFF";
const homeSoftBlue = "#EEF6FF";
const homeSoftTeal = "#EAFBF7";

function quickActionIcon(action: HomeQuickAction) {
  const iconProps = {
    size: 22,
    strokeWidth: 2.35,
    color: visualTokens.finance.xrpPositive,
  };

  if (action.key === "addCard") return <Plus {...iconProps} />;
  if (action.key === "convert") return <RefreshCcw {...iconProps} />;
  if (action.key === "withdraw") return <ArrowDown {...iconProps} />;
  if (action.key === "scan") return <ScanLine {...iconProps} />;

  return <CreditCard {...iconProps} />;
}

function SectionLabel({ children }: { children: string }) {
  return (
    <Text
      variant="label"
      color="secondary"
      style={{
        letterSpacing: visualTokens.typography.sectionLabelLetterSpacing,
        fontSize: 14,
        lineHeight: 18,
        fontWeight: "700",
      }}
    >
      {children}
    </Text>
  );
}

function HeroChartElement() {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        flex: 1,
        width: "100%",
        overflow: "hidden",
        backgroundColor: homeSoftBlue,
      }}
    >
      <View
        style={{
          position: "absolute",
          right: -56,
          top: -48,
          width: 158,
          height: 158,
          borderRadius: 79,
          backgroundColor: "rgba(38,83,232,0.13)",
        }}
      />
      <View
        style={{
          position: "absolute",
          left: -34,
          bottom: -64,
          width: 164,
          height: 164,
          borderRadius: 82,
          backgroundColor: "rgba(20,184,166,0.13)",
        }}
      />

      <View
        style={{
          position: "absolute",
          left: 18,
          right: 0,
          top: 48,
          height: 1,
          backgroundColor: "rgba(100,116,139,0.15)",
        }}
      />
      <View
        style={{
          position: "absolute",
          left: 18,
          right: 0,
          top: 94,
          height: 1,
          backgroundColor: "rgba(100,116,139,0.12)",
        }}
      />

      <View
        style={{
          position: "absolute",
          left: 18,
          right: 0,
          bottom: 28,
          height: 94,
          flexDirection: "row",
          alignItems: "flex-end",
          gap: 10,
        }}
      >
        {heroChartBars.map((height, index) => (
          <View
            key={`hero-chart-bar-${index}`}
            style={{
              width: 11,
              height,
              borderRadius: 999,
              backgroundColor:
                index === heroChartBars.length - 2
                  ? "rgba(20,184,166,0.92)"
                  : "rgba(100,116,139,0.24)",
            }}
          />
        ))}
      </View>

      {heroChartLineSegments.map((segment, index) => (
        <View
          key={`hero-chart-line-${index}`}
          style={{
            position: "absolute",
            left: segment.left,
            top: segment.top,
            width: segment.width,
            height: 3,
            borderRadius: 999,
            backgroundColor: "rgba(20,184,166,0.92)",
            transform: [{ rotate: segment.rotate }],
          }}
        />
      ))}

      <View
        style={{
          position: "absolute",
          right: 24,
          top: 46,
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: visualTokens.finance.xrpPositive,
        }}
      />
    </View>
  );
}

function HomeHeroBalanceCard({ model }: { model: HomeScenarioProps["model"] }) {
  return (
    <Surface
      variant="elevated"
      padding="none"
      radius="xl"
      border="default"
      style={{
        minHeight: heroMinHeight,
        borderRadius: visualTokens.cards.heroRadius,
        backgroundColor: homeSurface,
        borderColor: homeBorder,
        overflow: "hidden",
        ...visualTokens.cards.subtleShadow,
      }}
    >
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          width: "48%",
        }}
      >
        <HeroChartElement />
      </View>

      <View
        style={{
          minHeight: heroMinHeight,
          paddingHorizontal: 22,
          paddingVertical: 20,
          justifyContent: "space-between",
        }}
      >
        <Stack gap="sm" style={{ width: "62%" }}>
          <Stack gap="xs">
            <Text
              variant="label"
              style={{
                color: homeInk,
                fontSize: 15,
                lineHeight: 19,
                fontWeight: "800",
                letterSpacing: 0.2,
              }}
            >
              {model.balance.label}
            </Text>
            <Text
              variant="bodySmall"
              style={{
                color: homeMuted,
                fontSize: 14,
                lineHeight: 19,
                fontWeight: "500",
              }}
            >
              {model.balance.subtitle}
            </Text>
          </Stack>

          <Stack gap="xs">
            <Text
              variant="headingMedium"
              style={{
                color: homeInk,
                fontSize: 43,
                lineHeight: 47,
                letterSpacing: -1.8,
                fontWeight: "800",
              }}
            >
              {model.balance.fiatValue}
            </Text>
            <Text
              variant="title"
              style={{
                color: homeInk,
                fontSize: 20,
                lineHeight: 25,
                fontWeight: "800",
                letterSpacing: 0.1,
              }}
            >
              {model.balance.cryptoValue}
            </Text>
          </Stack>

          <Text
            variant="bodySmall"
            style={{
              color: homeMuted,
              fontSize: 14,
              lineHeight: 19,
              fontWeight: "500",
            }}
          >
            {model.balance.trendLabel}
          </Text>
        </Stack>

        <Surface
          variant="secondary"
          padding="sm"
          radius="round"
          border="subtle"
          style={{
            position: "absolute",
            right: 22,
            top: 18,
            width: 40,
            height: 40,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(255,255,255,0.78)",
            borderColor: "rgba(100,116,139,0.18)",
          }}
        >
          <CreditCard size={21} strokeWidth={2.2} color={homeMuted} />
        </Surface>
      </View>
    </Surface>
  );
}

function HomeQuickActionCard({
  action,
  onPress,
}: {
  action: HomeQuickAction;
  onPress: () => void;
}) {
  return (
    <Surface
      variant="elevated"
      padding="sm"
      radius="lg"
      border="default"
      style={{
        flex: 1,
        minWidth: 0,
        borderRadius: visualTokens.cards.actionRadius,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={action.label}
        accessibilityHint={action.description}
        onPress={onPress}
        style={({ pressed }) => ({
          minHeight: quickActionMinHeight,
          alignItems: "center",
          justifyContent: "center",
          gap: 7,
          opacity: pressed ? 0.72 : 1,
        })}
      >
        <Surface
          variant="secondary"
          padding="sm"
          radius="round"
          border="subtle"
          style={{
            width: quickActionIconSize,
            height: quickActionIconSize,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#F8FAFC",
            borderColor: "rgba(226,232,240,0.78)",
          }}
        >
          {quickActionIcon(action)}
        </Surface>

        <Text
          variant="label"
          align="center"
          style={{
            color: homeInk,
            fontSize: 13,
            lineHeight: 17,
            fontWeight: "800",
          }}
        >
          {action.label}
        </Text>
      </Pressable>
    </Surface>
  );
}

function HomeRecentConversionCard({
  model,
}: {
  model: NonNullable<HomeScenarioProps["model"]["recentConversion"]>;
}) {
  const amount = model.amountLabel.includes("→")
    ? model.amountLabel
    : `${model.amountLabel} → +102.4 XRP`;

  return (
    <Surface
      variant="elevated"
      padding="lg"
      radius="xl"
      border="default"
      style={{
        borderRadius: visualTokens.cards.surfaceRadius,
        borderColor: homeBorder,
        backgroundColor: homeSurface,
      }}
    >
      <Stack gap="md">
        <Inline align="flex-start" justify="space-between" gap="md">
          <Inline align="center" gap="md" style={{ flex: 1, minWidth: 0 }}>
            <Surface
              variant="secondary"
              padding="sm"
              radius="round"
              border="default"
              style={{
                width: 46,
                height: 46,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: homeSoftTeal,
                borderColor: "rgba(20,184,166,0.28)",
              }}
            >
              <CreditCard size={24} strokeWidth={2.25} color={visualTokens.finance.xrpPositive} />
            </Surface>

            <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
              <Text
                variant="title"
                style={{
                  color: homeInk,
                  fontSize: 18,
                  lineHeight: 23,
                  fontWeight: "800",
                }}
              >
                {model.title}
              </Text>
              <Text
                variant="bodySmall"
                style={{
                  color: homeMuted,
                  fontSize: 14,
                  lineHeight: 19,
                  fontWeight: "500",
                }}
              >
                {model.subtitle}
              </Text>
            </Stack>
          </Inline>

          <Surface
            variant="secondary"
            padding="sm"
            radius="round"
            border="subtle"
            style={{
              backgroundColor: "#ECFDF5",
              borderColor: "rgba(22,163,74,0.28)",
            }}
          >
            <Inline align="center" gap="xs">
              <CheckCircle2 size={14} strokeWidth={2.4} color="#16A34A" />
              <Text
                variant="label"
                style={{
                  color: "#15803D",
                  fontSize: 13,
                  lineHeight: 16,
                  fontWeight: "700",
                }}
              >
                {model.statusLabel}
              </Text>
            </Inline>
          </Surface>
        </Inline>

        <Inline align="flex-end" justify="space-between" gap="md">
          <Stack gap="xs">
            <Text
              variant="headingMedium"
              style={{
                color: homeInk,
                fontSize: 27,
                lineHeight: 32,
                fontWeight: "800",
                letterSpacing: -0.6,
              }}
            >
              {amount}
            </Text>
            <Text
              variant="bodySmall"
              style={{
                color: homeMuted,
                fontSize: 13,
                lineHeight: 18,
                fontWeight: "500",
              }}
            >
              {model.timestampLabel}
            </Text>
          </Stack>
        </Inline>
      </Stack>
    </Surface>
  );
}

export function HomeScenario({ model, onQuickAction, onRefresh }: HomeScenarioProps) {
  return (
    <Stack
      gap="md"
      style={{
        flex: 1,
        backgroundColor: visualTokens.screen.background,
        paddingTop: homeTopPadding,
      }}
    >
      <Inline align="center" justify="space-between" gap="md">
        <Stack gap="xs" style={{ flex: 1 }}>
          <Text variant="bodySmall" color="secondary">
            {model.greeting.eyebrow}
          </Text>
          <Text variant="headingMedium">{model.greeting.title}</Text>
        </Stack>

        <Surface
          variant="elevated"
          padding="md"
          radius="round"
          border="default"
          style={{
            width: avatarSize,
            height: avatarSize,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: avatarSize / 2,
            ...visualTokens.cards.subtleShadow,
          }}
        >
          <Text variant="label" align="center">
            {model.greeting.avatarLabel}
          </Text>
        </Surface>
      </Inline>

      <HomeHeroBalanceCard model={model} />

      <Stack gap="sm">
        <SectionLabel>Quick Actions</SectionLabel>

        <Inline gap="sm" wrap={false}>
          {model.quickActions.map((action) => (
            <HomeQuickActionCard
              key={action.key}
              action={action}
              onPress={() => onQuickAction(action.key)}
            />
          ))}
        </Inline>
      </Stack>

      {model.recentConversion ? (
        <Stack gap="sm">
          <SectionLabel>Recent Conversion</SectionLabel>
          <HomeRecentConversionCard model={model.recentConversion} />
        </Stack>
      ) : null}

      {model.inProgressConversion ? (
        <Stack gap="sm">
          <SectionLabel>Conversion in Progress</SectionLabel>
          <Surface
            variant="elevated"
            padding="none"
            radius="xl"
            border="default"
            style={{
              borderRadius: visualTokens.cards.surfaceRadius,
              overflow: "hidden",
            }}
          >
            <ConversionCard
              title={model.inProgressConversion.title}
              subtitle={model.inProgressConversion.subtitle}
              amountLabel={model.inProgressConversion.amountLabel}
              statusLabel={model.inProgressConversion.statusLabel}
              tone={model.inProgressConversion.tone}
              timestampLabel={model.inProgressConversion.timestampLabel}
            />
          </Surface>
        </Stack>
      ) : null}

      {model.loadError ? (
        <Surface
          variant="secondary"
          padding="lg"
          radius="xl"
          border="default"
          gap="sm"
          style={{ borderRadius: visualTokens.cards.surfaceRadius }}
        >
          <Text variant="title">Unable to load some data</Text>
          <Text color="secondary">{model.loadError}</Text>
          <Button onPress={onRefresh}>Retry</Button>
        </Surface>
      ) : null}

      {model.loading ? (
        <Surface
          variant="secondary"
          padding="xl"
          radius="xl"
          border="default"
          gap="md"
          style={{ borderRadius: visualTokens.cards.surfaceRadius }}
        >
          <ActivityIndicator />
          <Text color="secondary" align="center">
            Loading account…
          </Text>
        </Surface>
      ) : null}
    </Stack>
  );
}
