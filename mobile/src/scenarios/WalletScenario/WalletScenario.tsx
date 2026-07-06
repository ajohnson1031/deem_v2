import { ActivityIndicator } from "react-native";

import { Button, EmptyState, Inline, Stack, Surface, Text, WalletCard } from "@/src/design";

import type { WalletScenarioProps } from "./WalletScenario.types";

export function WalletScenario({
  model,
  onRefresh,
  onAddCard,
  onOpenActivity,
}: WalletScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="xs">
        <Text variant="headingMedium">{model.title}</Text>
        <Text color="secondary">{model.subtitle}</Text>
      </Stack>

      {model.state.error ? (
        <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
          <Text variant="title">Unable to load wallet</Text>
          <Text color="secondary">{model.state.error}</Text>
          <Button onPress={onRefresh}>Retry</Button>
        </Surface>
      ) : null}

      {model.state.loading ? (
        <Surface variant="secondary" padding="xl" radius="xl" border="default" gap="md">
          <ActivityIndicator />
          <Text color="secondary" align="center">
            Loading wallet…
          </Text>
        </Surface>
      ) : model.state.hasWallet ? (
        <>
          <WalletCard
            title={model.hero.title}
            fiatValue={model.hero.fiatValue}
            cryptoValue={model.hero.cryptoValue}
            subtitle={model.hero.subtitle}
            trendLabel={model.hero.trendLabel}
          />

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">Wallet details</Text>

            <Stack gap="md">
              {model.metrics.map((metric) => (
                <Inline key={metric.label} align="flex-start" justify="space-between" gap="md">
                  <Stack gap="xs" style={{ flex: 1 }}>
                    <Text variant="label">{metric.label}</Text>
                    <Text variant="bodySmall" color="secondary">
                      {metric.description}
                    </Text>
                  </Stack>

                  <Text weight="700" align="right" style={{ flex: 1 }}>
                    {metric.value}
                  </Text>
                </Inline>
              ))}
            </Stack>
          </Surface>

          <Inline gap="md" wrap>
            <Button onPress={onRefresh} variant="secondary" style={{ flexGrow: 1 }}>
              Refresh
            </Button>

            <Button onPress={onOpenActivity} variant="secondary" style={{ flexGrow: 1 }}>
              View Activity
            </Button>
          </Inline>
        </>
      ) : (
        <EmptyState
          title={model.empty.title}
          description={model.empty.description}
          action={<Button onPress={onAddCard}>Add Card</Button>}
        />
      )}
    </Stack>
  );
}
