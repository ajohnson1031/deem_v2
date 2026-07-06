import { ActivityIndicator } from "react-native";

import { Button, ConversionCard, Inline, Stack, Surface, Text, WalletCard } from "@/src/design";

import type { HomeQuickAction } from "@/src/screens/home";
import type { HomeScenarioProps } from "./HomeScenario.types";

function quickActionIcon(action: HomeQuickAction) {
  if (action.key === "addCard") return "+";
  if (action.key === "cards") return "▣";
  if (action.key === "wallet") return "◎";
  if (action.key === "scan") return "⌁";

  return "•";
}

export function HomeScenario({
  model,
  activityList,
  onQuickAction,
  onRefresh,
  onOpenAdmin,
  onSignOut,
}: HomeScenarioProps) {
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

        <Inline gap="sm" wrap>
          {model.quickActions.map((action) => (
            <Surface
              key={action.key}
              variant="secondary"
              padding="md"
              radius="lg"
              border="default"
              style={{ flexGrow: 1, flexBasis: "44%" }}
            >
              <Button variant="secondary" onPress={() => onQuickAction(action.key)}>
                {quickActionIcon(action)} {action.label}
              </Button>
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

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Inline align="center" justify="space-between">
          <Text variant="title">Dev Status</Text>
          <Text variant="label" color="secondary">
            {model.activityCount} activity
          </Text>
        </Inline>

        <Stack gap="sm">
          {model.devStatus.map((item) => (
            <Inline key={item.label} align="flex-start" justify="space-between" gap="md">
              <Text color="secondary" style={{ flex: 1 }}>
                {item.label}
              </Text>

              <Text variant="label" align="right" style={{ flex: 1 }}>
                {item.value}
              </Text>
            </Inline>
          ))}
        </Stack>

        <Inline gap="md" wrap>
          <Button variant="secondary" onPress={onOpenAdmin} style={{ flexGrow: 1 }}>
            Admin Tools
          </Button>

          <Button
            variant="secondary"
            onPress={onSignOut}
            disabled={model.signingOut}
            style={{ flexGrow: 1 }}
          >
            {model.signingOut ? "Signing Out..." : "Sign Out"}
          </Button>
        </Inline>
      </Surface>

      <Inline align="center" justify="space-between">
        <Text variant="headingMedium">Recent activity</Text>
        <Text color="secondary">{model.activityCount}</Text>
      </Inline>

      {model.loading ? (
        <Surface variant="secondary" padding="xl" radius="xl" border="default" gap="md">
          <ActivityIndicator />
          <Text color="secondary" align="center">
            Loading activity…
          </Text>
        </Surface>
      ) : (
        <Stack gap="md" style={{ flex: 1 }}>
          {activityList}
        </Stack>
      )}
    </Stack>
  );
}
