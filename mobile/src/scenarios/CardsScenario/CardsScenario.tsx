import { ActivityIndicator } from "react-native";

import { Badge, Button, EmptyState, Inline, Stack, Surface, Text } from "@/src/design";

import type { CardInventoryItem, CardsAction } from "@/src/screens/cards";
import type { CardsScenarioProps } from "./CardsScenario.types";

function actionGlyph(action: CardsAction) {
  if (action.key === "addCard") return "+";
  if (action.key === "scan") return "⌁";
  if (action.key === "activity") return "↻";

  return "•";
}

function typeLabel(card: CardInventoryItem) {
  if (card.type === "OPEN_LOOP") return "Open loop";

  return "Store card";
}

export function CardsScenario({ model, onAction, onRefresh }: CardsScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="xs">
        <Text variant="headingMedium">{model.title}</Text>
        <Text color="secondary">{model.subtitle}</Text>
      </Stack>

      {model.state.error ? (
        <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
          <Text variant="title">Unable to load cards</Text>
          <Text color="secondary">{model.state.error}</Text>
          <Button onPress={onRefresh}>Retry</Button>
        </Surface>
      ) : null}

      {model.state.loading ? (
        <Surface variant="secondary" padding="xl" radius="xl" border="default" gap="md">
          <ActivityIndicator />
          <Text color="secondary" align="center">
            Loading cards…
          </Text>
        </Surface>
      ) : model.state.hasCards ? (
        <>
          <Surface variant="elevated" padding="xl" radius="xl" border="default" gap="md">
            <Text color="secondary">{model.hero.label}</Text>
            <Text variant="headingMedium">{model.hero.value}</Text>
            <Text variant="bodySmall" color="secondary">
              {model.hero.description}
            </Text>
          </Surface>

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
                <Button
                  variant={action.key === "addCard" ? "primary" : "secondary"}
                  onPress={() => onAction(action.key)}
                >
                  {actionGlyph(action)} {action.label}
                </Button>
              </Surface>
            ))}
          </Inline>

          <Inline gap="sm" wrap>
            {model.summary.map((item) => (
              <Surface
                key={item.label}
                variant="secondary"
                padding="md"
                radius="lg"
                border="default"
                style={{ flexGrow: 1, flexBasis: "28%" }}
              >
                <Stack gap="xs">
                  <Text variant="label">{item.label}</Text>
                  <Text variant="title">{item.value}</Text>
                  <Text variant="bodySmall" color="secondary">
                    {item.description}
                  </Text>
                </Stack>
              </Surface>
            ))}
          </Inline>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Inline align="center" justify="space-between" gap="md">
              <Stack gap="xs" style={{ flex: 1 }}>
                <Text variant="title">Saved Cards</Text>
                <Text variant="bodySmall" color="secondary">
                  Review saved cards and eligible balances.
                </Text>
              </Stack>

              <Button variant="secondary" onPress={onRefresh}>
                Refresh
              </Button>
            </Inline>

            <Stack gap="md">
              {model.inventory.map((card) => (
                <Surface
                  key={card.id}
                  variant="elevated"
                  padding="lg"
                  radius="xl"
                  border="default"
                  gap="md"
                >
                  <Inline align="center" justify="space-between" gap="md">
                    <Inline align="center" gap="md" style={{ flex: 1 }}>
                      <Surface variant="secondary" padding="md" radius="lg" border="default">
                        <Text variant="label">▣</Text>
                      </Surface>

                      <Stack gap="xs" style={{ flex: 1 }}>
                        <Text variant="label">{card.brand}</Text>
                        <Text variant="bodySmall" color="secondary">
                          {typeLabel(card)} • •••• {card.last4}
                        </Text>
                      </Stack>
                    </Inline>

                    <Stack gap="xs" style={{ alignItems: "flex-end" }}>
                      <Text variant="label" align="right">
                        {card.balanceLabel}
                      </Text>
                      <Badge tone={card.tone}>{card.statusLabel}</Badge>
                    </Stack>
                  </Inline>
                </Surface>
              ))}
            </Stack>
          </Surface>
        </>
      ) : (
        <EmptyState
          title={model.empty.title}
          description={model.empty.description}
          action={<Button onPress={() => onAction("addCard")}>Add Card</Button>}
        />
      )}
    </Stack>
  );
}
