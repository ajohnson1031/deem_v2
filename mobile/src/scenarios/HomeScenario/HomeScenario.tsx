import { ActivityIndicator, Pressable, View } from "react-native";

import { Button, ConversionCard, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";

import type { HomeQuickAction } from "@/src/screens/home";
import type { HomeScenarioProps } from "./HomeScenario.types";

const avatarSize = 48;
const quickActionMinHeight = 76;
const quickActionIconSize = 30;
const heroMinHeight = 210;
const homeTopPadding = visualTokens.screen.paddingTop - 6;

const heroChartBars = [28, 44, 36, 58, 48, 74, 66];
const heroChartLineSegments = [
  { left: 25, top: 84, width: 34, rotate: "-22deg" },
  { left: 55, top: 72, width: 34, rotate: "15deg" },
  { left: 86, top: 77, width: 40, rotate: "-28deg" },
  { left: 121, top: 60, width: 37, rotate: "18deg" },
  { left: 153, top: 65, width: 42, rotate: "-30deg" },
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
        width: 214,
        height: 124,
        borderRadius: 24,
        backgroundColor: "rgba(255,255,255,0.08)",
        overflow: "hidden",
        paddingHorizontal: 16,
        paddingVertical: 14,
      }}
    >
      <View
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          top: 34,
          height: 1,
          backgroundColor: "rgba(255,255,255,0.08)",
        }}
      />
      <View
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          top: 70,
          height: 1,
          backgroundColor: "rgba(255,255,255,0.08)",
        }}
      />

      <View style={{ flex: 1, flexDirection: "row", alignItems: "flex-end", gap: 10 }}>
        {heroChartBars.map((height, index) => (
          <View
            key={`hero-chart-bar-${index}`}
            style={{
              width: 12,
              height,
              borderRadius: 999,
              backgroundColor:
                index === heroChartBars.length - 1
                  ? "rgba(20,184,166,0.88)"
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
            backgroundColor: "rgba(20,184,166,0.95)",
            transform: [{ rotate: segment.rotate }],
          }}
        />
      ))}

      <View
        style={{
          position: "absolute",
          right: 18,
          top: 28,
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
      padding="xl"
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
          right: -42,
          top: -52,
          width: 164,
          height: 164,
          borderRadius: 82,
          backgroundColor: "rgba(38,83,232,0.16)",
        }}
      />
      <View
        style={{
          position: "absolute",
          right: 86,
          bottom: -68,
          width: 190,
          height: 190,
          borderRadius: 95,
          backgroundColor: "rgba(20,138,102,0.12)",
        }}
      />

      <Inline align="flex-start" justify="space-between" gap="lg">
        <Stack gap="md" style={{ flex: 1, minWidth: 0 }}>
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
                fontSize: 44,
                lineHeight: 50,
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

        <Stack gap="sm" style={{ alignItems: "flex-end" }}>
          <Surface
            variant="secondary"
            padding="sm"
            radius="round"
            border="subtle"
            style={{
              width: 42,
              height: 42,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(255,255,255,0.08)",
            }}
          >
            <Text variant="title" style={{ color: "rgba(255,255,255,0.92)" }}>
              ⊡
            </Text>
          </Surface>

          <HeroChartElement />
        </Stack>
      </Inline>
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
