import { useState } from "react";
import {
  ActivityIndicator,
  LayoutAnimation,
  Platform,
  Pressable,
  UIManager,
  View,
} from "react-native";
import {
  ArrowDownUp,
  ArrowUpRight,
  ChevronRight,
  FileText,
  Info,
  MoreHorizontal,
  Plus,
  RefreshCcw,
  X,
} from "lucide-react-native";

import { Button, EmptyState, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";
import { useScreenStickyHeader } from "@/src/layout";

import type { CardInventoryItem } from "@/src/screens/cards";
import type { CardsScenarioProps } from "./CardsScenario.types";

const addButtonSize = 44;
const activeActionSize = 42;
const stackCardHeight = 228;
const stackCardOverlap = 60;
const stackHeight = stackCardHeight + stackCardOverlap * 3;
const activeCardHeight = 224;
const summaryButtonRadius = 10;

const cardsInk = "#0F172A";
const cardsMuted = "#64748B";
const cardsBorder = "#E2E8F0";
const cardsSurface = "#FFFFFF";
const cardsTeal = "#009688";
const cardsPositive = "#00897B";
const cardsNegative = "#E11D48";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

function configureCardsLandingTransition() {
  LayoutAnimation.configureNext({
    duration: 240,
    update: {
      type: LayoutAnimation.Types.easeInEaseOut,
      property: LayoutAnimation.Properties.opacity,
    },
    create: {
      type: LayoutAnimation.Types.easeInEaseOut,
      property: LayoutAnimation.Properties.opacity,
    },
  });
}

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
    fontWeight: "700" as const,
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
  activityTitle: {
    fontSize: 20,
    lineHeight: 25,
    fontWeight: "750" as const,
    letterSpacing: -0.2,
  },
  activitySection: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "750" as const,
  },
  activityRowTitle: {
    fontSize: 15,
    lineHeight: 19,
    fontWeight: "650" as const,
  },
  activityTime: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500" as const,
  },
  activityAmount: {
    fontSize: 15,
    lineHeight: 19,
    fontWeight: "700" as const,
  },
};

type CardsViewMode = "landing" | "active";

type CardActivityItem = {
  id: string;
  title: string;
  time: string;
  amount?: string;
  tone?: "positive" | "negative" | "neutral";
  icon: "balance" | "quote" | "conversion" | "withdrawal" | "added";
};

type CardActivityGroup = {
  label: string;
  items: CardActivityItem[];
};

const cardActivityGroups: CardActivityGroup[] = [
  {
    label: "Today",
    items: [
      { id: "balance-checked", title: "Balance checked", time: "9:12 AM", icon: "balance" },
      { id: "quote-generated", title: "Quote generated", time: "9:14 AM", icon: "quote" },
      {
        id: "conversion-completed",
        title: "Conversion completed",
        time: "9:16 AM",
        amount: "+102.4 XRP",
        tone: "positive",
        icon: "conversion",
      },
    ],
  },
  {
    label: "Yesterday",
    items: [
      {
        id: "withdrawal",
        title: "Withdrawal",
        time: "10:58 AM",
        amount: "-50.00 XRP",
        tone: "negative",
        icon: "withdrawal",
      },
    ],
  },
  {
    label: "Jul 6",
    items: [{ id: "card-added", title: "Card added", time: "8:42 AM", icon: "added" }],
  },
];

const cardActivityAmountByBrand: Record<string, string> = {
  visa: "+102.4 XRP",
  amazon: "+41.2 XRP",
  target: "+31.6 XRP",
  "best-buy": "+27.8 XRP",
  generic: "+18.4 XRP",
};

function getSelectedCardActivityGroups(card: CardInventoryItem): CardActivityGroup[] {
  const artKind = getCardArtKind(card);
  const processorLabel = getMetadataProcessorLabel(card);
  const conversionAmount = cardActivityAmountByBrand[artKind] ?? cardActivityAmountByBrand.generic;

  return cardActivityGroups.map((group) => ({
    ...group,
    items: group.items.map((item) => {
      if (item.id === "balance-checked") {
        return {
          ...item,
          title: `${processorLabel} balance checked`,
        };
      }

      if (item.id === "quote-generated") {
        return {
          ...item,
          title: `${processorLabel} quote generated`,
        };
      }

      if (item.id === "conversion-completed") {
        return {
          ...item,
          title: `${processorLabel} conversion completed`,
          amount: conversionAmount,
        };
      }

      if (item.id === "card-added") {
        return {
          ...item,
          title: `${card.networkLabel} added`,
        };
      }

      return item;
    }),
  }));
}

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

function HeaderActionButton({
  label,
  onPress,
  children,
}: {
  label: string;
  onPress: () => void;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: activeActionSize,
        height: activeActionSize,
        borderRadius: activeActionSize / 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "rgba(203, 213, 225, 0.72)",
        opacity: pressed ? 0.72 : 1,
        ...visualTokens.cards.subtleShadow,
      })}
    >
      {children}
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

function AmazonCardFace({ card }: { card: CardInventoryItem }) {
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

      <Stack
        style={{
          position: "absolute",
          left: 26,
          top: 18,
        }}
        gap="xs"
      >
        <Text
          variant="headingMedium"
          style={{
            color: "#FFFFFF",
            ...cardsType.stackBrand,
          }}
        >
          amazon
        </Text>
        <Text variant="label" style={{ color: "rgba(255,255,255,0.74)", ...cardsType.cardKicker }}>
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
          color: "#FF9900",
          ...cardsType.cardProcessor,
        }}
      >
        AMZN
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

function TargetCardFace({ card }: { card: CardInventoryItem }) {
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

      <Inline
        align="center"
        gap="md"
        style={{
          position: "absolute",
          left: 26,
          top: 22,
        }}
      >
        <View
          style={{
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
        <Stack gap="xs">
          <Text variant="headingMedium" style={{ color: cardsInk, ...cardsType.stackBrand }}>
            Target
          </Text>
          <Text variant="label" style={{ color: cardsMuted, ...cardsType.cardKicker }}>
            GIFT CARD
          </Text>
        </Stack>
      </Inline>

      <Stack
        style={{
          position: "absolute",
          right: 26,
          top: 24,
          alignItems: "flex-end",
        }}
        gap="xs"
      >
        <Text variant="title" align="right" style={{ color: cardsInk, ...cardsType.cardBalance }}>
          {card.balanceLabel}
        </Text>
        <Text
          variant="bodySmall"
          align="right"
          style={{ color: cardsMuted, ...cardsType.cardBalanceCaption }}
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
          color: cardsInk,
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
          color: "#CC0000",
          ...cardsType.cardProcessor,
        }}
      >
        TGT
      </Text>
    </>
  );
}

function BestBuyCardFace({ card }: { card: CardInventoryItem }) {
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
          color: "#F7D047",
          ...cardsType.cardProcessor,
        }}
      >
        BBY
      </Text>

      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 44,
          top: 72,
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
          top: 102,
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

function CardFaceArtwork({ card }: { card: CardInventoryItem }) {
  const artKind = getCardArtKind(card);

  return (
    <>
      {artKind === "visa" ? <VisaCardFace card={card} /> : null}
      {artKind === "amazon" ? <AmazonCardFace card={card} /> : null}
      {artKind === "target" ? <TargetCardFace card={card} /> : null}
      {artKind === "best-buy" ? <BestBuyCardFace card={card} /> : null}
      {artKind === "generic" ? <GenericCardFace card={card} /> : null}
    </>
  );
}

function SavedCardFace({
  card,
  index,
  height,
  onPress,
}: {
  card: CardInventoryItem;
  index: number;
  height: number;
  onPress: () => void;
}) {
  const isDominantCard = index === 0;
  const cardTop = index * stackCardOverlap;
  const exposedStripTop = cardTop + height - stackCardOverlap;
  const hitTop = isDominantCard ? cardTop : exposedStripTop;
  const exposedHitHeight = isDominantCard ? height : stackCardOverlap;
  const artworkOffsetTop = isDominantCard ? 0 : -1 * (height - stackCardOverlap);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${card.networkLabel} ending in ${card.last4}`}
      onPress={onPress}
      style={({ pressed }) => ({
        position: "absolute",
        left: 0,
        right: 0,
        top: hitTop,
        height: exposedHitHeight,
        borderRadius: visualTokens.cards.heroRadius,
        overflow: "visible",
        opacity: pressed ? 0.94 : 1,
        zIndex: 10 - index,
      })}
    >
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: artworkOffsetTop,
          height,
          borderRadius: visualTokens.cards.heroRadius,
          overflow: "hidden",
          ...visualTokens.cards.subtleShadow,
        }}
      >
        <CardFaceArtwork card={card} />
      </View>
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
        <SavedCardFace
          key={card.id}
          card={card}
          index={index}
          height={stackCardHeight}
          onPress={() => onSelectCard(card)}
        />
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

function ActivityIcon({ type }: { type: CardActivityItem["icon"] }) {
  const commonProps = { size: 18, strokeWidth: 2.25, color: cardsTeal };

  const icon =
    type === "balance" ? (
      <ArrowUpRight {...commonProps} />
    ) : type === "quote" ? (
      <FileText {...commonProps} />
    ) : type === "conversion" ? (
      <RefreshCcw {...commonProps} />
    ) : type === "withdrawal" ? (
      <ArrowDownUp {...commonProps} />
    ) : (
      <Plus {...commonProps} />
    );

  return (
    <View
      style={{
        width: 32,
        height: 32,
        borderRadius: 7,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0,150,136,0.12)",
      }}
    >
      {icon}
    </View>
  );
}

function CardActivityRow({ item, isLast }: { item: CardActivityItem; isLast: boolean }) {
  return (
    <Inline
      align="center"
      justify="space-between"
      gap="md"
      style={{
        paddingVertical: 10,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: "rgba(226,232,240,0.82)",
      }}
    >
      <Inline align="center" gap="md" style={{ flex: 1, minWidth: 0 }}>
        <ActivityIcon type={item.icon} />
        <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
          <Text variant="label" style={{ color: cardsInk, ...cardsType.activityRowTitle }}>
            {item.title}
          </Text>
          <Text variant="bodySmall" style={{ color: cardsMuted, ...cardsType.activityTime }}>
            {item.time}
          </Text>
        </Stack>
      </Inline>

      {item.amount ? (
        <Text
          variant="label"
          align="right"
          style={{
            color: item.tone === "negative" ? cardsNegative : cardsPositive,
            ...cardsType.activityAmount,
          }}
        >
          {item.amount}
        </Text>
      ) : null}

      <ChevronRight size={18} strokeWidth={2.1} color={cardsMuted} />
    </Inline>
  );
}

function CardActivityPanel({ card }: { card: CardInventoryItem }) {
  const groups = getSelectedCardActivityGroups(card);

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
      <Stack gap="md">
        <Text variant="title" style={{ color: cardsInk, ...cardsType.activityTitle }}>
          Card Activity
        </Text>

        {groups.map((group) => (
          <Stack key={group.label} gap="xs">
            <Text variant="label" style={{ color: cardsInk, ...cardsType.activitySection }}>
              {group.label}
            </Text>
            <Stack gap="none">
              {group.items.map((item, index) => (
                <CardActivityRow
                  key={item.id}
                  item={item}
                  isLast={index === group.items.length - 1}
                />
              ))}
            </Stack>
          </Stack>
        ))}
      </Stack>
    </Surface>
  );
}

function getActiveConvertButtonLabel(card: CardInventoryItem) {
  return card.canConvert ? "Convert Balance" : "No Balance to Convert";
}

function getActiveConvertButtonBackground(card: CardInventoryItem) {
  return card.canConvert ? cardsTeal : "rgba(148,163,184,0.22)";
}

function getActiveConvertButtonTextColor(card: CardInventoryItem) {
  return card.canConvert ? "#FFFFFF" : cardsMuted;
}

function ActiveCardView({
  card,
  onClose,
  onMore,
  onConvert,
}: {
  card: CardInventoryItem;
  onClose: () => void;
  onMore: () => void;
  onConvert: () => void;
}) {
  return (
    <Stack gap="lg" style={{ flex: 1, paddingBottom: 18 }}>
      <Stack gap="md" style={{ paddingBottom: 22 }}>
        <View
          style={{
            height: activeCardHeight,
            borderRadius: visualTokens.cards.heroRadius,
            overflow: "hidden",
            ...visualTokens.cards.subtleShadow,
          }}
        >
          <CardFaceArtwork card={card} />
        </View>

        <Stack gap="xs">
          <Text variant="title" style={{ color: cardsInk, ...cardsType.summaryTitle }}>
            {card.networkLabel} •••• {card.last4}
          </Text>
          <Text variant="bodySmall" style={{ color: cardsMuted, ...cardsType.summaryLabel }}>
            {card.balanceCaption}: {card.balanceLabel}
          </Text>
        </Stack>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${getActiveConvertButtonLabel(card)} for ${card.networkLabel}`}
          disabled={!card.canConvert}
          onPress={card.canConvert ? onConvert : undefined}
          style={({ pressed }) => ({
            minHeight: 48,
            borderRadius: summaryButtonRadius,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: getActiveConvertButtonBackground(card),
            opacity: card.canConvert && pressed ? 0.78 : 1,
          })}
        >
          <Text
            variant="label"
            align="center"
            style={{ color: getActiveConvertButtonTextColor(card), ...cardsType.button }}
          >
            {getActiveConvertButtonLabel(card)}
          </Text>
        </Pressable>

        <View style={{ height: 4 }} />

        <CardActivityPanel card={card} />
      </Stack>
    </Stack>
  );
}

export function CardsScenario({ model, onAction, onRefresh }: CardsScenarioProps) {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<CardsViewMode>("landing");

  const selectedCard =
    model.inventory.find((card) => card.id === selectedCardId) ?? model.inventory[0] ?? null;

  function openActiveView(card: CardInventoryItem) {
    configureCardsLandingTransition();
    setSelectedCardId(card.id);
    setViewMode("active");
  }

  function closeActiveView() {
    configureCardsLandingTransition();
    setViewMode("landing");
  }

  useScreenStickyHeader(
    viewMode === "active" && selectedCard ? (
      <Inline align="center" justify="space-between">
        <HeaderActionButton label="Close card details" onPress={closeActiveView}>
          <X size={22} strokeWidth={2.25} color={cardsMuted} />
        </HeaderActionButton>

        <HeaderActionButton
          label="More card actions"
          onPress={() => onAction("cardActions", selectedCard)}
        >
          <MoreHorizontal size={22} strokeWidth={2.25} color={cardsMuted} />
        </HeaderActionButton>
      </Inline>
    ) : (
      <Inline align="center" justify="space-between" gap="md">
        <Text variant="headingMedium" style={{ color: cardsInk, ...cardsType.title }}>
          {model.title}
        </Text>

        <AddIconButton label={model.headerActionLabel} onPress={() => onAction("addCard")} />
      </Inline>
    ),
    [model.headerActionLabel, model.title, selectedCard?.id, viewMode],
  );

  return (
    <Stack
      gap="md"
      style={{
        flex: 1,
        backgroundColor: visualTokens.screen.background,
        paddingTop: 0,
      }}
    >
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
        viewMode === "active" ? (
          <ActiveCardView
            card={selectedCard}
            onClose={closeActiveView}
            onMore={() => onAction("cardActions", selectedCard)}
            onConvert={() => onAction("convertCard", selectedCard)}
          />
        ) : (
          <Stack gap="md">
            <CardsLandingStack
              cards={model.inventory}
              selectedCard={selectedCard}
              onSelectCard={(card) => {
                openActiveView(card);
              }}
            />
            <SelectedCardSummary
              card={selectedCard}
              onViewActivity={() => openActiveView(selectedCard)}
            />
            <LandingHelper />
          </Stack>
        )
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
