import { ActivityIndicator } from "react-native";

import { Button, EmptyState, Inline, Stack, Surface, Text, WalletCard } from "@/src/design";

import type { WalletAction } from "@/src/screens/wallet";
import type { WalletScenarioProps } from "./WalletScenario.types";

function actionGlyph(action: WalletAction) {
  if (action.key === "deposit") return "□";
  if (action.key === "withdraw") return "⇣";
  if (action.key === "send") return "↗";

  return "•";
}

export function WalletScenario({ model, onAction, onAddCard }: WalletScenarioProps) {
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
          <Button onPress={() => onAction("refresh")}>Retry</Button>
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
            title={model.hero.label}
            fiatValue={model.hero.fiatValue}
            cryptoValue={model.hero.cryptoValue}
            subtitle={model.hero.trendLabel}
            trendLabel="Live balance"
          />

          <Inline gap="md" wrap>
            {model.actions.map((action) => (
              <Surface
                key={action.key}
                variant="secondary"
                padding="md"
                radius="lg"
                border="default"
                style={{ flexGrow: 1, flexBasis: "28%" }}
              >
                <Button variant="secondary" onPress={() => onAction(action.key)}>
                  {actionGlyph(action)} {action.label}
                </Button>
              </Surface>
            ))}
          </Inline>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">Linked Accounts</Text>

            <Stack gap="md">
              {model.linkedAccounts.map((account) => (
                <Inline key={account.id} align="center" justify="space-between" gap="md">
                  <Inline align="center" gap="md" style={{ flex: 1 }}>
                    <Surface variant="elevated" padding="sm" radius="lg" border="default">
                      <Text variant="label">C</Text>
                    </Surface>

                    <Stack gap="xs" style={{ flex: 1 }}>
                      <Text variant="label">{account.name}</Text>
                      <Text variant="bodySmall" color="secondary">
                        {account.masked}
                      </Text>
                    </Stack>
                  </Inline>

                  <Text
                    variant="label"
                    color={account.primary ? "primary" : "secondary"}
                    align="right"
                  >
                    {account.primary ? "Primary" : "›"}
                  </Text>
                </Inline>
              ))}
            </Stack>
          </Surface>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">XRP</Text>

            <Stack gap="md">
              {model.xrpRows.map((row) => (
                <Inline key={row.label} align="center" justify="space-between" gap="md">
                  <Text color="secondary" style={{ flex: 1 }}>
                    {row.label}
                  </Text>

                  <Text variant="label" align="right" style={{ flex: 1 }}>
                    {row.value}
                  </Text>
                </Inline>
              ))}
            </Stack>
          </Surface>

          <Inline gap="md" wrap>
            <Button variant="secondary" onPress={() => onAction("refresh")} style={{ flexGrow: 1 }}>
              Refresh
            </Button>

            <Button
              variant="secondary"
              onPress={() => onAction("activity")}
              style={{ flexGrow: 1 }}
            >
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
