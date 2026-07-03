import { ActivityIndicator } from "react-native";

import { Button, ConversionCard, Inline, Stack, Surface, Text, WalletCard } from "@/src/design";

import type { HomeQuickAction } from "@/src/screens/home";
import type { HomeScenarioProps } from "./HomeScenario.types";

function actionForKey(
  action: HomeQuickAction,
  handlers: Pick<HomeScenarioProps, "onAddCard" | "onRefresh" | "onOpenAdmin" | "onSignOut">,
) {
  if (action.key === "addCard") return handlers.onAddCard;
  if (action.key === "refresh") return handlers.onRefresh;
  if (action.key === "admin") return handlers.onOpenAdmin;
  if (action.key === "signOut") return handlers.onSignOut;

  return handlers.onRefresh;
}

export function HomeScenario({
  model,
  activityList,
  onAddCard,
  onRefresh,
  onOpenAdmin,
  onSignOut,
}: HomeScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <WalletCard
        title={model.wallet.title}
        fiatValue={model.wallet.fiatValue}
        cryptoValue={model.wallet.cryptoValue}
        subtitle={model.wallet.subtitle}
        trendLabel={model.wallet.trendLabel}
      />

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Quick actions</Text>

        <Inline gap="md" wrap>
          {model.quickActions.map((action) => (
            <Button
              key={action.key}
              variant={action.key === "addCard" ? "primary" : "secondary"}
              onPress={actionForKey(action, {
                onAddCard,
                onRefresh,
                onOpenAdmin,
                onSignOut,
              })}
              style={{
                flexGrow: 1,
                flexBasis: "44%",
              }}
            >
              {action.label}
            </Button>
          ))}
        </Inline>
      </Surface>

      {model.recentConversion ? (
        <ConversionCard
          title={model.recentConversion.title}
          subtitle={model.recentConversion.subtitle}
          amountLabel={model.recentConversion.amountLabel}
          statusLabel={model.recentConversion.statusLabel}
          tone={model.recentConversion.tone}
          timestampLabel={model.recentConversion.timestampLabel}
        />
      ) : null}

      {model.inProgressConversion ? (
        <ConversionCard
          title={model.inProgressConversion.title}
          subtitle={model.inProgressConversion.subtitle}
          amountLabel={model.inProgressConversion.amountLabel}
          statusLabel={model.inProgressConversion.statusLabel}
          tone={model.inProgressConversion.tone}
          timestampLabel={model.inProgressConversion.timestampLabel}
        />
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

              <Text align="right" weight="700" style={{ flex: 1 }}>
                {item.value}
              </Text>
            </Inline>
          ))}
        </Stack>

        <Button variant="secondary" onPress={onSignOut} disabled={model.signingOut}>
          {model.signingOut ? "Signing Out..." : "Sign Out"}
        </Button>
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
