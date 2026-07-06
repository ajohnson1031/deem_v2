import { ActivityIndicator } from "react-native";

import {
  Button,
  ConversionCard,
  EmptyState,
  Inline,
  Stack,
  Surface,
  Text,
  WalletCard,
} from "@/src/design";

import type { HomeQuickAction } from "@/src/screens/home";
import type { HomeScenarioProps } from "./HomeScenario.types";

function quickActionIcon(action: HomeQuickAction) {
  if (action.key === "cards") return "▣";
  if (action.key === "wallet") return "◎";

  return "•";
}

export function HomeScenario({ model, activityList, onQuickAction, onRefresh }: HomeScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Inline align="center" justify="space-between" gap="md">
        <Stack gap="xs" style={{ flex: 1 }}>
          <Text variant="bodySmall" color="secondary">
            {model.greeting.eyebrow}
          </Text>
          <Text variant="headingMedium">{model.greeting.title}</Text>
          <Text variant="bodySmall" color="secondary">
            {model.greeting.subtitle}
          </Text>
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

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Stack gap="xs">
          <Text variant="title">{model.primaryAction.label}</Text>
          <Text variant="bodySmall" color="secondary">
            {model.primaryAction.description}
          </Text>
        </Stack>

        <Button onPress={() => onQuickAction(model.primaryAction.key)}>Start Conversion</Button>
      </Surface>

      <Inline gap="md" wrap>
        {model.quickActions.map((action) => (
          <Surface
            key={action.key}
            variant="secondary"
            padding="md"
            radius="lg"
            border="default"
            style={{ flexGrow: 1, flexBasis: "44%" }}
          >
            <Stack gap="sm">
              <Text variant="title">{quickActionIcon(action)}</Text>
              <Stack gap="xs">
                <Text variant="label">{action.label}</Text>
                <Text variant="bodySmall" color="secondary">
                  {action.description}
                </Text>
              </Stack>
              <Button variant="secondary" onPress={() => onQuickAction(action.key)}>
                Open
              </Button>
            </Stack>
          </Surface>
        ))}
      </Inline>

      {model.inProgressConversion ? (
        <Stack gap="sm">
          <Text variant="label">Continue Conversion</Text>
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

      {model.recentConversion ? (
        <Stack gap="sm">
          <Text variant="label">Latest Conversion</Text>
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

      {model.loadError ? (
        <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
          <Text variant="title">Unable to load account data</Text>
          <Text color="secondary">{model.loadError}</Text>
          <Button onPress={onRefresh}>Retry</Button>
        </Surface>
      ) : null}

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Inline align="center" justify="space-between">
          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="title">{model.activityPreviewTitle}</Text>
            <Text variant="bodySmall" color="secondary">
              {model.activityPreviewSubtitle}
            </Text>
          </Stack>

          <Button variant="secondary" onPress={onRefresh}>
            Refresh
          </Button>
        </Inline>

        {model.loading ? (
          <Surface variant="secondary" padding="xl" radius="xl" border="default" gap="md">
            <ActivityIndicator />
            <Text color="secondary" align="center">
              Loading activity…
            </Text>
          </Surface>
        ) : model.activityCount > 0 ? (
          <Stack gap="md">{activityList}</Stack>
        ) : (
          <EmptyState
            title={model.emptyActivity.title}
            description={model.emptyActivity.description}
          />
        )}
      </Surface>
    </Stack>
  );
}
