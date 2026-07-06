import { ActivityIndicator, Pressable } from "react-native";

import { Badge, Button, EmptyState, Inline, Stack, Surface, Text, useTheme } from "@/src/design";

import type { CardInventoryItem } from "@/src/screens/cards";
import type { CardsScenarioProps } from "./CardsScenario.types";

function typeLabel(card: CardInventoryItem) {
  if (card.type === "OPEN_LOOP") return "Open loop";

  return "Store card";
}

function AddIconButton({ label, onPress }: { label: string; onPress: () => void }) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.colors.surface.secondary,
        borderWidth: 1,
        borderColor: theme.colors.border.default,
        opacity: pressed ? theme.opacity.pressed : 1,
      })}
    >
      <Text variant="title" align="center">
        +
      </Text>
    </Pressable>
  );
}

function SavedCard({ card }: { card: CardInventoryItem }) {
  return (
    <Surface variant="elevated" padding="md" radius="xl" border="default" gap="sm">
      <Inline align="center" justify="space-between" gap="md">
        <Inline align="center" gap="md" style={{ flex: 1, minWidth: 0 }}>
          <Surface variant="secondary" padding="md" radius="lg" border="default">
            <Text variant="label">▣</Text>
          </Surface>

          <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
            <Text variant="label">{card.brand}</Text>
            <Text variant="bodySmall" color="secondary">
              {typeLabel(card)} • •••• {card.last4}
            </Text>
            <Text variant="bodySmall" color="secondary">
              {card.helper}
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
  );
}

export function CardsScenario({ model, onAction, onRefresh }: CardsScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Inline align="center" justify="space-between" gap="md">
        <Stack gap="xs" style={{ flex: 1 }}>
          <Text variant="headingMedium">{model.title}</Text>
          <Text color="secondary">{model.subtitle}</Text>
        </Stack>

        <AddIconButton label={model.headerActionLabel} onPress={() => onAction("addCard")} />
      </Inline>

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
        <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
          <Inline align="center" justify="space-between" gap="md">
            <Stack gap="xs" style={{ flex: 1 }}>
              <Text variant="title">{model.inventoryTitle}</Text>
              <Text variant="bodySmall" color="secondary">
                {model.inventorySubtitle}
              </Text>
            </Stack>

            <Button variant="secondary" onPress={onRefresh}>
              {model.refreshLabel}
            </Button>
          </Inline>

          <Stack gap="md">
            {model.inventory.map((card) => (
              <SavedCard key={card.id} card={card} />
            ))}
          </Stack>
        </Surface>
      ) : (
        <EmptyState
          title={model.empty.title}
          description={model.empty.description}
          action={<Button onPress={() => onAction("addCard")}>{model.empty.actionLabel}</Button>}
        />
      )}
    </Stack>
  );
}
