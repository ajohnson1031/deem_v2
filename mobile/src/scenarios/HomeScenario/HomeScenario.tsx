import { ActivityIndicator, Pressable } from "react-native";

import { Button, ConversionCard, Inline, Stack, Surface, Text, WalletCard } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";

import type { HomeQuickAction } from "@/src/screens/home";
import type { HomeScenarioProps } from "./HomeScenario.types";

const avatarSize = 44;
const quickActionMinHeight = 86;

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
        ...visualTokens.cards.subtleShadow,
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
          style={{ minWidth: 34, alignItems: "center" }}
        >
          <Text variant="title" align="center" style={{ color: visualTokens.finance.xrpPositive }}>
            {quickActionIcon(action)}
          </Text>
        </Surface>

        <Text variant="label" align="center" style={{ fontSize: 13 }}>
          {action.label}
        </Text>
      </Pressable>
    </Surface>
  );
}

export function HomeScenario({ model, onQuickAction, onRefresh }: HomeScenarioProps) {
  return (
    <Stack
      gap="lg"
      style={{
        flex: 1,
        backgroundColor: visualTokens.screen.background,
        paddingTop: visualTokens.screen.paddingTop,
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
          radius="xl"
          border="default"
          style={{
            width: avatarSize,
            height: avatarSize,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: visualTokens.cards.compactRadius,
            ...visualTokens.cards.subtleShadow,
          }}
        >
          <Text variant="label" align="center">
            {model.greeting.avatarLabel}
          </Text>
        </Surface>
      </Inline>

      <Surface
        variant="elevated"
        padding="none"
        radius="xl"
        border="default"
        style={{
          borderRadius: visualTokens.cards.heroRadius,
          overflow: "hidden",
          ...visualTokens.cards.subtleShadow,
        }}
      >
        <WalletCard
          title={model.balance.label}
          fiatValue={model.balance.fiatValue}
          cryptoValue={model.balance.cryptoValue}
          subtitle={model.balance.subtitle}
          trendLabel={model.balance.trendLabel}
        />
      </Surface>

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
              ...visualTokens.cards.subtleShadow,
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
              ...visualTokens.cards.subtleShadow,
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
