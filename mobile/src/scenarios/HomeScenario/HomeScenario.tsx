import { ActivityIndicator, Pressable, View } from "react-native";

import { Button, ConversionCard, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";

import type { HomeQuickAction } from "@/src/screens/home";
import type { HomeScenarioProps } from "./HomeScenario.types";

const avatarSize = 48;
const quickActionMinHeight = 76;
const quickActionIconSize = 30;
const heroMinHeight = 184;
const homeTopPadding = visualTokens.screen.paddingTop - 6;

const heroChartBars = [22, 34, 28, 48, 38, 58, 52];
const heroChartLineSegments = [
  { left: 24, top: 60, width: 28, rotate: "-22deg" },
  { left: 49, top: 51, width: 30, rotate: "12deg" },
  { left: 76, top: 54, width: 34, rotate: "-25deg" },
  { left: 106, top: 43, width: 31, rotate: "15deg" },
  { left: 134, top: 46, width: 36, rotate: "-28deg" },
];

function quickActionIcon(action: HomeQuickAction) {
  if (action.key === "addCard") return "+";
  if (action.key === "convert") return "↻";
  if (action.key === "withdraw") return "↓";
  if (action.key === "scan") return "⌁";

  return "•";
}

function SectionLabel({ children }: { children: string }) {
  return (
    <Text
      variant="label"
      color="secondary"
      style={{ letterSpacing: visualTokens.typography.sectionLabelLetterSpacing }}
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
        width: 176,
        height: 92,
        borderRadius: 22,
        backgroundColor: "rgba(255,255,255,0.08)",
        overflow: "hidden",
        paddingHorizontal: 14,
        paddingVertical: 12,
      }}
    >
      <View
        style={{
          position: "absolute",
          left: 14,
          right: 14,
          top: 28,
          height: 1,
          backgroundColor: "rgba(255,255,255,0.08)",
        }}
      />
      <View
        style={{
          position: "absolute",
          left: 14,
          right: 14,
          top: 56,
          height: 1,
          backgroundColor: "rgba(255,255,255,0.08)",
        }}
      />

      <View style={{ flex: 1, flexDirection: "row", alignItems: "flex-end", gap: 8 }}>
        {heroChartBars.map((height, index) => (
          <View
            key={`hero-chart-bar-${index}`}
            style={{
              width: 10,
              height,
              borderRadius: 999,
              backgroundColor:
                index === heroChartBars.length - 2
                  ? "rgba(20,184,166,0.86)"
                  : "rgba(255,255,255,0.16)",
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
          right: 15,
          top: 24,
          width: 9,
          height: 9,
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
      padding="lg"
      radius="xl"
      border="default"
      style={{
        minHeight: heroMinHeight,
        borderRadius: visualTokens.cards.heroRadius,
        backgroundColor: "#0B1531",
        overflow: "hidden",
        ...visualTokens.cards.subtleShadow,
      }}
    >
      <View
        style={{
          position: "absolute",
          right: -56,
          top: -54,
          width: 156,
          height: 156,
          borderRadius: 78,
          backgroundColor: "rgba(38,83,232,0.14)",
        }}
      />
      <View
        style={{
          position: "absolute",
          right: 112,
          bottom: -96,
          width: 176,
          height: 176,
          borderRadius: 88,
          backgroundColor: "rgba(20,138,102,0.1)",
        }}
      />

      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 22,
          bottom: 24,
          opacity: 0.9,
        }}
      >
        <HeroChartElement />
      </View>

      <Stack gap="sm" style={{ maxWidth: "64%" }}>
        <Stack gap="xs">
          <Text variant="label" style={{ color: "rgba(255,255,255,0.92)" }}>
            {model.balance.label}
          </Text>
          <Text variant="bodySmall" style={{ color: "rgba(255,255,255,0.78)" }}>
            {model.balance.subtitle}
          </Text>
        </Stack>

        <Stack gap="xs">
          <Text
            variant="headingMedium"
            style={{
              color: "#FFFFFF",
              fontSize: 42,
              lineHeight: 48,
              letterSpacing: -1.5,
            }}
          >
            {model.balance.fiatValue}
          </Text>
          <Text variant="title" style={{ color: "rgba(255,255,255,0.88)" }}>
            {model.balance.cryptoValue}
          </Text>
        </Stack>

        <Text variant="bodySmall" style={{ color: "rgba(255,255,255,0.72)" }}>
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
          right: 26,
          top: 22,
          width: 38,
          height: 38,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(255,255,255,0.08)",
        }}
      >
        <Text variant="label" style={{ color: "rgba(255,255,255,0.92)" }}>
          ⊡
        </Text>
      </Surface>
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
          gap: 5,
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
          }}
        >
          <Text variant="label" align="center" style={{ color: visualTokens.finance.xrpPositive }}>
            {quickActionIcon(action)}
          </Text>
        </Surface>

        <Text variant="label" align="center" style={{ fontSize: 12 }}>
          {action.label}
        </Text>
      </Pressable>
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
              title={model.recentConversion.title}
              subtitle={model.recentConversion.subtitle}
              amountLabel={model.recentConversion.amountLabel}
              statusLabel={model.recentConversion.statusLabel}
              tone={model.recentConversion.tone}
              timestampLabel={model.recentConversion.timestampLabel}
            />
          </Surface>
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
