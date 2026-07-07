import { ActivityIndicator, Pressable, View } from "react-native";
import { Info, Plus } from "lucide-react-native";

import { Button, EmptyState, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";

import type { CardInventoryItem } from "@/src/screens/cards";
import type { CardsScenarioProps } from "./CardsScenario.types";

const addButtonSize = 44;
const stackCardHeight = 228;
const stackCardOverlap = 60;
const stackHeight = stackCardHeight + stackCardOverlap * 3;
const summaryButtonRadius = 8;

const cardsInk = "#0F172A";
const cardsMuted = "#64748B";
const cardsBorder = "#E2E8F0";
const cardsSurface = "#FFFFFF";
const cardsTeal = "#009688";

const cardsType = {
  title: {
    fontSize: 29,
    lineHeight: 34,
    fontWeight: "800" as const,
    letterSpacing: -0.65,
  },
  cardLogo: {
    fontSize: 34,
    lineHeight: 38,
    fontWeight: "800" as const,
    letterSpacing: 0.2,
  },
  cardKicker: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "600" as const,
    letterSpacing: 4,
  },
  cardBalance: {
    fontSize: 23,
    lineHeight: 28,
    fontWeight: "500" as const,
    letterSpacing: 0.1,
  },
  cardBalanceCaption: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "500" as const,
  },
  cardLast4: {
    fontSize: 19,
    lineHeight: 24,
    fontWeight: "500" as const,
    letterSpacing: 2,
  },
  cardProcessor: {
    fontSize: 31,
    lineHeight: 35,
    fontWeight: "800" as const,
    letterSpacing: 0.2,
  },
  stackBrand: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: "800" as const,
    letterSpacing: -0.4,
  },
  summaryTitle: {
    fontSize: 18,
    lineHeight: 23,
    fontWeight: "750" as const,
    letterSpacing: -0.15,
  },
  summaryLabel: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "500" as const,
  },
  summaryAmount: {
    fontSize: 24,
    lineHeight: 29,
    fontWeight: "650" as const,
    letterSpacing: -0.35,
  },
  button: {
    fontSize: 15,
    lineHeight: 19,
    fontWeight: "700" as const,
  },
  helper: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "500" as const,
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

function getCardArtKind(card: CardInventoryItem) {
  const brand = card.brand.toLowerCase();

  if (brand.includes("visa")) return "visa";
  if (brand.includes("amazon")) return "amazon";
  if (brand.includes("target")) return "target";
  if (brand.includes("best")) return "best-buy";

  return "generic";
}

function getOrderedCards(inventory: CardInventoryItem[], selectedCardId: string | null) {
  if (!selectedCardId) return inventory;

  const selected = inventory.find((card) => card.id === selectedCardId);
  if (!selected) return inventory;

  return [selected, ...inventory.filter((card) => card.id !== selected.id)];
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
      <Plus size={22} strokeWidth={2.35} color={cardsTeal} />
    </Pressable>
  );
}

function VisaCardFace({ card }: { card: CardInventoryItem }) {
  return (
    <>
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#06245F",
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: -80,
          bottom: -126,
          width: 440,
          height: 330,
          borderRadius: 180,
          borderWidth: 1,
          borderColor: "rgba(37,99,235,0.22)",
          transform: [{ rotate: "-13deg" }],
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 112,
          top: 18,
          width: 280,
          height: 330,
          borderRadius: 170,
          borderWidth: 2,
          borderColor: "rgba(0,115,255,0.32)",
          transform: [{ rotate: "23deg" }],
        }}
      />

      <Stack
        style={{
          position: "absolute",
          left: 26,
          top: 22,
        }}
        gap="xs"
      >
        <Text variant="headingMedium" style={{ color: "#FFFFFF", ...cardsType.cardLogo }}>
          VISA
        </Text>
        <Text variant="label" style={{ color: "rgba(255,255,255,0.86)", ...cardsType.cardKicker }}>
          GIFT CARD
        </Text>
      </Stack>

      <Stack
        style={{
          position: "absolute",
          right: 26,
          top: 24,
          alignItems: "flex-end",
        }}
        gap="xs"
      >
        <Text variant="title" align="right" style={{ color: "#FFFFFF", ...cardsType.cardBalance }}>
          {card.balanceLabel}
        </Text>
        <Text
          variant="bodySmall"
          align="right"
          style={{ color: "rgba(255,255,255,0.72)", ...cardsType.cardBalanceCaption }}
        >
          Balance
        </Text>
      </Stack>

      <Text
        variant="title"
        style={{
          position: "absolute",
          left: 26,
          bottom: 30,
          color: "#FFFFFF",
          ...cardsType.cardLast4,
        }}
      >
        •••• {card.last4}
      </Text>

      <Text
        variant="headingMedium"
        style={{
          position: "absolute",
          right: 34,
          bottom: 30,
          color: "#FFFFFF",
          ...cardsType.cardProcessor,
        }}
      >
        VISA
      </Text>
    </>
  );
}

function AmazonCardFace() {
  return (
    <>
      <View style={{ position: "absolute", inset: 0, backgroundColor: "#171C1D" }} />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: -14,
          bottom: -52,
          width: 290,
          height: 120,
          borderRadius: 70,
          backgroundColor: "rgba(255,255,255,0.04)",
        }}
      />
      <Text
        variant="headingMedium"
        style={{
          position: "absolute",
          left: 26,
          top: 18,
          color: "#FFFFFF",
          ...cardsType.stackBrand,
        }}
      >
        amazon
      </Text>
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: 68,
          top: 54,
          width: 68,
          height: 14,
          borderBottomWidth: 4,
          borderBottomColor: "#FF9900",
          borderRadius: 20,
          transform: [{ rotate: "-7deg" }],
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 68,
          top: 44,
          width: 190,
          height: 52,
          borderBottomWidth: 8,
          borderBottomColor: "#FF9900",
          borderRadius: 90,
          transform: [{ rotate: "-3deg" }],
        }}
      />
    </>
  );
}

function TargetCardFace() {
  return (
    <>
      <View style={{ position: "absolute", inset: 0, backgroundColor: "#FFFFFF" }} />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: -62,
          bottom: -72,
          width: 238,
          height: 154,
          borderRadius: 90,
          backgroundColor: "#DC001B",
        }}
      />
      <View
        style={{
          position: "absolute",
          left: 26,
          top: 22,
          width: 46,
          height: 46,
          borderRadius: 23,
          backgroundColor: "#CC0000",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: "#FFFFFF" }} />
      </View>
    </>
  );
}

function BestBuyCardFace() {
  return (
    <>
      <View style={{ position: "absolute", inset: 0, backgroundColor: "#063B91" }} />
      <Text
        variant="headingMedium"
        style={{
          position: "absolute",
          left: 26,
          top: 20,
          color: "#FFFFFF",
          ...cardsType.stackBrand,
        }}
      >
        BEST{"\n"}BUY
      </Text>
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 44,
          top: 28,
          width: 112,
          height: 64,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.72)",
          transform: [{ skewX: "-12deg" }],
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 144,
          top: 58,
          width: 7,
          height: 7,
          borderRadius: 4,
          backgroundColor: "#F7D047",
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: -34,
          bottom: -40,
          width: 240,
          height: 96,
          borderRadius: 80,
          backgroundColor: "rgba(59,130,246,0.12)",
        }}
      />
    </>
  );
}

function GenericCardFace({ card }: { card: CardInventoryItem }) {
  return (
    <>
      <View style={{ position: "absolute", inset: 0, backgroundColor: "#0B1531" }} />
      <Text
        variant="headingMedium"
        style={{
          position: "absolute",
          left: 26,
          top: 24,
          color: "#FFFFFF",
          ...cardsType.stackBrand,
        }}
      >
        {card.brand}
      </Text>
    </>
  );
}

function SavedCardFace({
  card,
  index,
  onPress,
}: {
  card: CardInventoryItem;
  index: number;
  onPress: () => void;
}) {
  const artKind = getCardArtKind(card);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${card.networkLabel} ending in ${card.last4}`}
      onPress={onPress}
      style={({ pressed }) => ({
        position: "absolute",
        left: 0,
        right: 0,
        top: index * stackCardOverlap,
        height: stackCardHeight,
        borderRadius: visualTokens.cards.heroRadius,
        overflow: "hidden",
        opacity: pressed ? 0.94 : 1,
        zIndex: 10 - index,
        ...visualTokens.cards.subtleShadow,
      })}
    >
      {artKind === "visa" ? <VisaCardFace card={card} /> : null}
      {artKind === "amazon" ? <AmazonCardFace /> : null}
      {artKind === "target" ? <TargetCardFace /> : null}
      {artKind === "best-buy" ? <BestBuyCardFace /> : null}
      {artKind === "generic" ? <GenericCardFace card={card} /> : null}
    </Pressable>
  );
}

function CardsLandingStack({
  cards,
  selectedCard,
  onSelectCard,
}: {
  cards: CardInventoryItem[];
  selectedCard: CardInventoryItem;
  onSelectCard: (card: CardInventoryItem) => void;
}) {
  const orderedCards = getOrderedCards(cards, selectedCard.id);

  return (
    <View style={{ height: stackHeight, width: "100%" }}>
      {orderedCards.map((card, index) => (
        <SavedCardFace key={card.id} card={card} index={index} onPress={() => onSelectCard(card)} />
      ))}
    </View>
  );
}

function SelectedCardSummary({
  card,
  onViewActivity,
}: {
  card: CardInventoryItem;
  onViewActivity: () => void;
}) {
  return (
    <Surface
      variant="elevated"
      padding="lg"
      radius="xl"
      border="default"
      style={{
        borderRadius: visualTokens.cards.surfaceRadius,
        borderColor: cardsBorder,
        backgroundColor: cardsSurface,
      }}
    >
      <Inline align="center" justify="space-between" gap="lg">
        <Stack gap="sm" style={{ flex: 1, minWidth: 0 }}>
          <Text
            variant="title"
            numberOfLines={1}
            style={{ color: cardsInk, ...cardsType.summaryTitle }}
          >
            {card.networkLabel} •••• {card.last4}
          </Text>
          <Text variant="bodySmall" style={{ color: cardsMuted, ...cardsType.summaryLabel }}>
            {card.balanceCaption}
          </Text>
          <Text variant="title" style={{ color: cardsInk, ...cardsType.summaryAmount }}>
            {card.balanceLabel}
          </Text>
        </Stack>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`View activity for ${card.networkLabel}`}
          onPress={onViewActivity}
          style={({ pressed }) => ({
            minWidth: 138,
            minHeight: 52,
            borderRadius: summaryButtonRadius,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: cardsTeal,
            opacity: pressed ? 0.78 : 1,
          })}
        >
          <Text variant="label" align="center" style={{ color: "#FFFFFF", ...cardsType.button }}>
            View Activity
          </Text>
        </Pressable>
      </Inline>
    </Surface>
  );
}

function LandingHelper() {
  return (
    <Inline align="center" gap="sm">
      <Info size={17} strokeWidth={2.2} color={cardsTeal} />
      <Text variant="bodySmall" style={{ color: cardsMuted, ...cardsType.helper }}>
        Tap a card to view details.
      </Text>
    </Inline>
  );
}

export function CardsScenario({ model, onAction, onRefresh }: CardsScenarioProps) {
  const selectedCard = model.inventory[0];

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
      ) : model.state.hasCards && selectedCard ? (
        <Stack gap="md">
          <CardsLandingStack
            cards={model.inventory}
            selectedCard={selectedCard}
            onSelectCard={() => undefined}
          />
          <SelectedCardSummary card={selectedCard} onViewActivity={() => undefined} />
          <LandingHelper />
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
