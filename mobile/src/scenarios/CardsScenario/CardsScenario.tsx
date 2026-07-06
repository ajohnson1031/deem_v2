import { ActivityIndicator, Pressable } from "react-native";

import { Badge, Button, EmptyState, Inline, Stack, Surface, Text } from "@/src/design";

import type { CardInventoryItem } from "@/src/screens/cards";
import type { CardsScenarioProps } from "./CardsScenario.types";

const cardBackground = "#0B1331";
const cardBorder = "rgba(224, 242, 254, 0.16)";

function AddIconButton({ label, onPress }: { label: string; onPress: () => void }) {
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
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "rgba(203, 213, 225, 0.72)",
        opacity: pressed ? 0.72 : 1,
      })}
    >
      <Text variant="title" align="center">
        +
      </Text>
    </Pressable>
  );
}

function SavedCard({ card, onConvert }: { card: CardInventoryItem; onConvert: () => void }) {
  const showConvertAction = card.canConvert && card.convertActionLabel;

  return (
    <Surface
      variant="elevated"
      padding="lg"
      radius="xl"
      border="default"
      gap="lg"
      style={{
        backgroundColor: cardBackground,
        borderColor: cardBorder,
        minHeight: 112,
      }}
    >
      <Inline align="flex-start" justify="space-between" gap="md">
        <Stack gap="md" style={{ flex: 1, minWidth: 0 }}>
          <Stack gap="xs">
            <Text variant="title" style={{ color: "#FFFFFF" }}>
              {card.brand}
            </Text>
            <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.78)" }}>
              •••• {card.last4}
            </Text>
          </Stack>

          <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.64)" }}>
            {card.networkLabel}
          </Text>

          {card.canConvert ? (
            <Badge tone={card.tone}>{card.statusLabel}</Badge>
          ) : (
            <Stack gap="xs">
              <Badge tone={card.tone}>{card.statusLabel}</Badge>
              {card.statusHelper ? (
                <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.64)" }}>
                  {card.statusHelper}
                </Text>
              ) : null}
            </Stack>
          )}
        </Stack>

        <Stack gap="sm" style={{ alignItems: "flex-end" }}>
          <Stack gap="xs" style={{ alignItems: "flex-end" }}>
            <Text variant="title" align="right" style={{ color: "#FFFFFF" }}>
              {card.balanceLabel}
            </Text>
            <Text variant="bodySmall" align="right" style={{ color: "rgba(224, 242, 254, 0.64)" }}>
              {card.balanceCaption}
            </Text>
          </Stack>

          {showConvertAction ? (
            <Button
              variant="secondary"
              onPress={card.convertActionDisabled ? undefined : onConvert}
            >
              {card.convertActionLabel}
            </Button>
          ) : null}
        </Stack>
      </Inline>
    </Surface>
  );
}

export function CardsScenario({ model, onAction, onRefresh }: CardsScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Inline align="center" justify="space-between" gap="md">
        <Text variant="headingMedium">{model.title}</Text>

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
        <Stack gap="md">
          {model.inventory.map((card) => (
            <SavedCard key={card.id} card={card} onConvert={() => onAction("convertCard", card)} />
          ))}
        </Stack>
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
