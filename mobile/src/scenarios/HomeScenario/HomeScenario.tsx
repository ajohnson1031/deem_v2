import { ActivityIndicator, Pressable } from "react-native";

import { Button, ConversionCard, Inline, Stack, Surface, Text, WalletCard } from "@/src/design";

import type { HomeQuickAction } from "@/src/screens/home";
import type { HomeScenarioProps } from "./HomeScenario.types";

function quickActionIcon(action: HomeQuickAction) {
  if (action.key === "addCard") return "+";
  if (action.key === "convert") return "↻";
  if (action.key === "withdraw") return "↓";
  if (action.key === "scan") return "⌁";

  return "•";
}

export function HomeScenario({ model, onQuickAction, onRefresh }: HomeScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Inline align="center" justify="space-between" gap="md">
        <Stack gap="xs" style={{ flex: 1 }}>
          <Text variant="bodySmall" color="secondary">
            {model.greeting.eyebrow}
          </Text>
          <Text variant="headingMedium">{model.greeting.title}</Text>
        </Stack>

        <Surface variant="elevated" padding="md" radius="xl" border="default">
          <Text variant="label" align="center">
            {model.greeting.avatarLabel}
          </Text>
        </Surface>
      </Inline>

      <WalletCard
        title={model.balance.label}
        fiatValue={model.balance.fiatValue}
        cryptoValue={model.balance.cryptoValue}
        subtitle={model.balance.subtitle}
        trendLabel={model.balance.trendLabel}
      />

      <Stack gap="sm">
        <Text variant="label">Quick Actions</Text>

        <Inline gap="sm" wrap={false}>
          {model.quickActions.map((action) => (
            <Surface
              key={action.key}
              variant="secondary"
              padding="sm"
              radius="lg"
              border="default"
              style={{ flex: 1, minWidth: 0 }}
            >
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={action.label}
                onPress={() => onQuickAction(action.key)}
                style={{
                  minHeight: 76,
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                <Text variant="title" align="center">
                  {quickActionIcon(action)}
                </Text>
                <Text variant="label" align="center" style={{ fontSize: 13 }}>
                  {action.label}
                </Text>
              </Pressable>
            </Surface>
          ))}
        </Inline>
      </Stack>

      {model.recentConversion ? (
        <Stack gap="sm">
          <Text variant="label">Recent Conversion</Text>
          <ConversionCard
            title={model.recentConversion.title}
            subtitle={model.recentConversion.subtitle}
            amountLabel={model.recentConversion.amountLabel}
            statusLabel={model.recentConversion.statusLabel}
            tone={model.recentConversion.tone}
            timestampLabel={model.recentConversion.timestampLabel}
          />
        </Stack>
      ) : null}

      {model.inProgressConversion ? (
        <Stack gap="sm">
          <Text variant="label">Conversion in Progress</Text>
          <ConversionCard
            title={model.inProgressConversion.title}
            subtitle={model.inProgressConversion.subtitle}
            amountLabel={model.inProgressConversion.amountLabel}
            statusLabel={model.inProgressConversion.statusLabel}
            tone={model.inProgressConversion.tone}
            timestampLabel={model.inProgressConversion.timestampLabel}
          />
        </Stack>
      ) : null}

      {model.loadError ? (
        <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
          <Text variant="title">Unable to load some data</Text>
          <Text color="secondary">{model.loadError}</Text>
          <Button onPress={onRefresh}>Retry</Button>
        </Surface>
      ) : null}

      {model.loading ? (
        <Surface variant="secondary" padding="xl" radius="xl" border="default" gap="md">
          <ActivityIndicator />
          <Text color="secondary" align="center">
            Loading account…
          </Text>
        </Surface>
      ) : null}
    </Stack>
  );
}
