import { ActivityIndicator, Pressable, View } from "react-native";
import { CreditCard, Plus } from "lucide-react-native";

import { Button, EmptyState, Inline, Stack, Surface, Text } from "@/src/design";
import { getProcessorLogoKind, ProcessorLogo } from "@/src/design/brand";
import { visualTokens } from "@/src/design/tokens/visual";

import type { CardInventoryItem } from "@/src/screens/cards";
import type { CardsScenarioProps } from "./CardsScenario.types";

const cardBackground = "#0B1531";
const cardBorder = visualTokens.cards.heroBorderColor;
const cardMinHeight = 124;
const addButtonSize = 44;

const cardsInk = "#0F172A";
const cardsHeroMuted = "rgba(255,255,255,0.66)";
const cardsHeroFaint = "rgba(255,255,255,0.42)";
const cardsWhite = "#FFFFFF";
const cardsConvertInk = "#0F172A";

const cardsType = {
  title: {
    fontSize: 29,
    lineHeight: 34,
    fontWeight: "800" as const,
    letterSpacing: -0.65,
  },
  brand: {
    fontSize: 20,
    lineHeight: 24,
    fontWeight: "700" as const,
    letterSpacing: -0.2,
  },
  masked: {
    fontSize: 13,
    lineHeight: 17,
    fontWeight: "600" as const,
  },
  status: {
    fontSize: 13,
    lineHeight: 17,
    fontWeight: "700" as const,
  },
  balance: {
    fontSize: 24,
    lineHeight: 29,
    fontWeight: "650" as const,
    letterSpacing: -0.35,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500" as const,
  },
  convert: {
    fontSize: 13,
    lineHeight: 16,
    fontWeight: "700" as const,
  },
};

function getMetadataProcessorLabel(card: CardInventoryItem) {
  const brand = card.brand.toLowerCase();

  if (brand.includes("visa")) return "VISA";
  if (brand.includes("amazon")) return "AMZN";
  if (brand.includes("target")) return "TGT";
  if (brand.includes("best")) return "BBY";

  return "CARD";
}

function AddIconButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: addButtonSize,
        height: addButtonSize,
        borderRadius: addButtonSize / 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "rgba(203, 213, 225, 0.72)",
        opacity: pressed ? 0.72 : 1,
        ...visualTokens.cards.subtleShadow,
      })}
    >
      <Plus size={22} strokeWidth={2.35} color={cardsInk} />
    </Pressable>
  );
}

function CardConvertButton({
  label,
  disabled,
  onPress,
}: {
  label: string;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={disabled ? undefined : onPress}
      style={({ pressed }) => ({
        minWidth: 96,
        minHeight: 38,
        paddingHorizontal: 18,
        paddingVertical: 9,
        borderRadius: 19,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "rgba(226,232,240,0.86)",
        opacity: disabled ? 0.58 : pressed ? 0.72 : 1,
      })}
    >
      <Text variant="label" align="center" style={{ color: cardsConvertInk, ...cardsType.convert }}>
        {label}
      </Text>
    </Pressable>
  );
}

function SavedCard({ card, onConvert }: { card: CardInventoryItem; onConvert: () => void }) {
  const showConvertAction = card.canConvert && card.convertActionLabel;
  const processorLabel = getMetadataProcessorLabel(card);
  const logoKind = getProcessorLogoKind(card.brand);

  return (
    <Surface
      variant="elevated"
      padding="none"
      radius="xl"
      border="default"
      style={{
        backgroundColor: cardBackground,
        borderColor: cardBorder,
        borderRadius: visualTokens.cards.heroRadius,
        minHeight: cardMinHeight,
        opacity: card.canConvert ? 1 : 0.76,
        overflow: "hidden",
        ...visualTokens.cards.subtleShadow,
      }}
    >
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: -44,
          top: -54,
          width: 158,
          height: 158,
          borderRadius: 79,
          backgroundColor: "rgba(38,83,232,0.14)",
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: 128,
          bottom: -84,
          width: 168,
          height: 168,
          borderRadius: 84,
          backgroundColor: "rgba(20,184,166,0.1)",
        }}
      />

      <Inline
        align="stretch"
        justify="space-between"
        gap="lg"
        style={{ padding: 16, minHeight: cardMinHeight }}
      >
        <Stack gap="md" style={{ flex: 1, minWidth: 0, justifyContent: "space-between" }}>
          <Inline align="center" gap="md">
            <ProcessorLogo kind={logoKind} label={card.brand} />

            <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
              <Text variant="title" style={{ color: cardsWhite, ...cardsType.brand }}>
                {card.brand}
              </Text>

              <Inline align="center" gap="sm">
                <CreditCard size={14} strokeWidth={2.1} color={cardsHeroMuted} />
                <Text variant="label" style={{ color: cardsHeroMuted, ...cardsType.masked }}>
                  {processorLabel} •••• {card.last4}
                </Text>
              </Inline>
            </Stack>
          </Inline>

          <Text variant="bodySmall" style={{ color: cardsHeroFaint, ...cardsType.caption }}>
            {card.networkLabel}
          </Text>
        </Stack>

        <Stack
          gap="md"
          style={{ alignItems: "flex-end", minWidth: 102, justifyContent: "space-between" }}
        >
          <Stack gap="xs" style={{ alignItems: "flex-end" }}>
            <Text variant="title" align="right" style={{ color: cardsWhite, ...cardsType.balance }}>
              {card.balanceLabel}
            </Text>
            {card.canConvert ? (
              <Text
                variant="bodySmall"
                align="right"
                style={{ color: cardsHeroMuted, ...cardsType.caption }}
              >
                {card.balanceCaption}
              </Text>
            ) : (
              <Text
                variant="label"
                align="right"
                style={{ color: "rgba(248,113,113,0.94)", ...cardsType.status }}
              >
                {card.statusLabel}
              </Text>
            )}
          </Stack>

          {showConvertAction ? (
            <CardConvertButton
              label={card.convertActionLabel}
              disabled={card.convertActionDisabled}
              onPress={onConvert}
            />
          ) : null}
        </Stack>
      </Inline>
    </Surface>
  );
}

export function CardsScenario({ model, onAction, onRefresh }: CardsScenarioProps) {
  return (
    <Stack
      gap="md"
      style={{
        flex: 1,
        backgroundColor: visualTokens.screen.background,
        paddingTop: visualTokens.screen.paddingTop,
      }}
    >
      <Inline align="center" justify="space-between" gap="md">
        <Text variant="headingMedium" style={{ color: cardsInk, ...cardsType.title }}>
          {model.title}
        </Text>

        <AddIconButton label={model.headerActionLabel} onPress={() => onAction("addCard")} />
      </Inline>

      {model.state.error ? (
        <Surface
          variant="secondary"
          padding="lg"
          radius="xl"
          border="default"
          gap="sm"
          style={{ borderRadius: visualTokens.cards.surfaceRadius }}
        >
          <Text variant="title">Unable to load cards</Text>
          <Text color="secondary">{model.state.error}</Text>
          <Button onPress={onRefresh}>Retry</Button>
        </Surface>
      ) : null}

      {model.state.loading ? (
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
            Loading cards…
          </Text>
        </Surface>
      ) : model.state.hasCards ? (
        <Stack gap="sm">
          {model.inventory.map((card) => (
            <SavedCard key={card.id} card={card} onConvert={() => onAction("convertCard", card)} />
          ))}
        </Stack>
      ) : (
        <Surface
          variant="secondary"
          padding="lg"
          radius="xl"
          border="default"
          style={{ borderRadius: visualTokens.cards.surfaceRadius }}
        >
          <EmptyState
            title={model.empty.title}
            description={model.empty.description}
            action={<Button onPress={() => onAction("addCard")}>{model.empty.actionLabel}</Button>}
          />
        </Surface>
      )}
    </Stack>
  );
}
