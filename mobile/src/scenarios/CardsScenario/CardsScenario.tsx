import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { ActivityIndicator, Pressable, View, useWindowDimensions } from "react-native";
import {
  ArrowLeftRight,
  ChevronRight,
  CreditCard,
  Ellipsis,
  Plus,
  Wallet,
  X,
} from "lucide-react-native";

import { Button, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";

import type { CardBrandKey, CardInventoryItem } from "@/src/screens/cards";
import type { CardsScenarioProps } from "./CardsScenario.types";

const figmaSsotNode = "84:65";
const figmaSsotName = "Cards Screen Intermediate States";

const ink = "#0F172A";
const muted = "#94A3B8";
const secondary = "#64748B";
const border = "#E3E6EB";
const surface = "#FFFFFF";
const cardSurface = "#F6F7FA";
const teal = "#14B8A6";
const success = "#22C55E";
const warning = "#F59E0B";
const error = "#EF4444";
const visaBlue = "#174FD6";
const visaDeep = "#0B2F7A";
const targetRed = "#EF4444";
const targetDeep = "#8B0E18";

type CardsRenderState = "empty" | "populated" | "active" | "expired";

type CardsMetrics = {
  contentWidth: number;
  cardHeight: number;
  heroHeight: number;
  addCardHeight: number;
  scale: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function useCardsMetrics(): CardsMetrics {
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(Math.max(width - 32, 0), 404);
  const scale = clamp(contentWidth / 384, 0.92, 1.06);

  return {
    contentWidth,
    cardHeight: Math.round(140 * scale),
    heroHeight: Math.round(180 * scale),
    addCardHeight: Math.round(80 * scale),
    scale,
  };
}

function getCardsRenderState({
  selectedCard,
  active,
  hasCards,
}: {
  selectedCard: CardInventoryItem | null;
  active: boolean;
  hasCards: boolean;
}): CardsRenderState {
  if (!hasCards) return "empty";
  if (active && selectedCard?.canConvert === false) return "expired";
  if (active) return "active";
  return "populated";
}

function cardShadow() {
  return visualTokens.cards?.subtleShadow ?? {};
}

function BrandLogo({
  brand,
  dark = false,
  compact = false,
}: {
  brand: CardBrandKey;
  dark?: boolean;
  compact?: boolean;
}) {
  if (brand === "visa") {
    return (
      <Text
        variant="headingMedium"
        style={{
          color: dark ? "#FFFFFF" : "#1434CB",
          fontSize: compact ? 24 : 30,
          lineHeight: compact ? 28 : 34,
          fontWeight: "900",
          fontStyle: "italic",
          letterSpacing: -1.8,
        }}
      >
        VISA
      </Text>
    );
  }

  if (brand === "amazon") {
    return (
      <Stack gap="none">
        <Text
          variant="headingMedium"
          style={{
            color: dark ? "#FFFFFF" : "#111827",
            fontSize: compact ? 23 : 27,
            lineHeight: compact ? 25 : 30,
            fontWeight: "800",
            letterSpacing: -1.1,
          }}
        >
          amazon
        </Text>
        <View
          style={{
            width: compact ? 45 : 54,
            height: 6,
            marginLeft: compact ? 15 : 19,
            marginTop: -2,
            borderBottomWidth: 3,
            borderBottomColor: "#FF9900",
            borderRadius: 999,
            transform: [{ rotate: "-7deg" }],
          }}
        />
      </Stack>
    );
  }

  if (brand === "target") {
    return (
      <Inline align="center" gap="xs">
        <View
          style={{
            width: compact ? 32 : 44,
            height: compact ? 32 : 44,
            borderRadius: compact ? 16 : 22,
            backgroundColor: "#CC0000",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              width: compact ? 18 : 25,
              height: compact ? 18 : 25,
              borderRadius: compact ? 9 : 13,
              backgroundColor: dark ? targetDeep : "#FFFFFF",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                width: compact ? 9 : 12,
                height: compact ? 9 : 12,
                borderRadius: compact ? 5 : 6,
                backgroundColor: "#CC0000",
              }}
            />
          </View>
        </View>
        <Text
          variant="title"
          style={{
            color: dark ? "#FFFFFF" : "#CC0000",
            fontSize: compact ? 13 : 16,
            lineHeight: compact ? 16 : 20,
            fontWeight: "900",
            letterSpacing: -0.2,
          }}
        >
          TARGET
        </Text>
      </Inline>
    );
  }

  return (
    <Stack gap="none">
      <Text
        variant="headingMedium"
        style={{
          color: dark ? "#FFFFFF" : "#0F2F86",
          fontSize: compact ? 20 : 26,
          lineHeight: compact ? 20 : 25,
          fontWeight: "900",
          letterSpacing: -1.15,
        }}
      >
        BEST
      </Text>
      <Inline align="center" gap="xs" style={{ marginTop: -3 }}>
        <Text
          variant="headingMedium"
          style={{
            color: dark ? "#FFFFFF" : "#0F2F86",
            fontSize: compact ? 20 : 26,
            lineHeight: compact ? 20 : 25,
            fontWeight: "900",
            letterSpacing: -1.15,
          }}
        >
          BUY
        </Text>
        <View
          style={{
            width: compact ? 18 : 24,
            height: compact ? 11 : 15,
            backgroundColor: "#FFF200",
            transform: [{ rotate: "5deg" }],
          }}
        />
      </Inline>
    </Stack>
  );
}

function CardFace({
  card,
  height,
  active = false,
  onPress,
}: {
  card: CardInventoryItem;
  height: number;
  active?: boolean;
  onPress?: () => void;
}) {
  const expiredHero = card.brandKey === "best-buy" && !card.canConvert && active;
  const darkCard = card.brandKey !== "amazon" && !expiredHero;
  const backgroundColor =
    card.brandKey === "amazon" || expiredHero
      ? "#FFFFFF"
      : card.brandKey === "target"
        ? targetRed
        : visaBlue;

  const secondaryColor = darkCard ? "rgba(255,255,255,0.78)" : "#111827";
  const primaryColor = darkCard ? "#FFFFFF" : "#000000";

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={`${card.networkLabel} ending in ${card.last4}`}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => ({
        height,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor,
        opacity: pressed ? 0.86 : 1,
        borderWidth: darkCard ? 0 : 1,
        borderColor: border,
        ...cardShadow(),
      })}
    >
      {darkCard ? (
        <>
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: card.brandKey === "target" ? targetDeep : visaDeep,
              opacity: 0.55,
            }}
          />
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              right: -70,
              top: -70,
              width: 230,
              height: 230,
              borderRadius: 115,
              backgroundColor: "rgba(37,99,235,0.32)",
            }}
          />
        </>
      ) : null}

      <View style={{ position: "absolute", left: 18, top: active ? 28 : 18 }}>
        <BrandLogo brand={card.brandKey} dark={darkCard} compact={!active} />
      </View>

      <Stack
        gap="none"
        style={{ position: "absolute", right: 16, top: active ? 28 : 18, alignItems: "flex-end" }}
      >
        <Text
          variant="title"
          align="right"
          style={{
            color: primaryColor,
            fontSize: active ? 30 : 22,
            lineHeight: active ? 35 : 27,
            fontWeight: "500",
            letterSpacing: -0.2,
          }}
        >
          {expiredHero ? "$82.50" : card.balanceLabel}
        </Text>
        <Text
          variant="bodySmall"
          align="right"
          style={{
            color: secondaryColor,
            fontSize: active ? 16 : 12,
            lineHeight: active ? 20 : 15,
            fontWeight: "500",
          }}
        >
          Balance
        </Text>
      </Stack>

      <Text
        variant="title"
        style={{
          position: "absolute",
          left: 18,
          bottom: active ? 52 : 22,
          color: primaryColor,
          fontSize: active ? 22 : 17,
          lineHeight: active ? 27 : 22,
          fontWeight: "500",
          letterSpacing: 1.4,
        }}
      >
        •••• {expiredHero ? "1234" : card.last4}
      </Text>

      {!active ? (
        <ChevronRight
          size={22}
          strokeWidth={2}
          color={darkCard ? "#FFFFFF" : ink}
          style={{ position: "absolute", right: 12, bottom: 24 }}
        />
      ) : null}

      {expiredHero ? (
        <View
          style={{
            position: "absolute",
            right: 28,
            bottom: 18,
            paddingHorizontal: 16,
            height: 35,
            borderRadius: 999,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(239,68,68,0.1)",
            borderWidth: 1,
            borderColor: "rgba(239,68,68,0.5)",
          }}
        >
          <Text variant="label" style={{ color: error, fontSize: 14, fontWeight: "700" }}>
            Expired
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

function AddCardRow({ height, onPress }: { height: number; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Add a Gift Card"
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: height,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: border,
        backgroundColor: cardSurface,
        opacity: pressed ? 0.76 : 1,
        paddingHorizontal: 18,
        justifyContent: "center",
      })}
    >
      <Inline align="center" justify="space-between" gap="md">
        <Inline align="center" gap="lg" style={{ flex: 1 }}>
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(20,184,166,0.1)",
            }}
          >
            <CreditCard size={22} strokeWidth={2} color={teal} />
          </View>
          <Stack gap="xs">
            <Text variant="label" style={{ color: ink, fontSize: 16, fontWeight: "800" }}>
              Add a Gift Card
            </Text>
            <Text variant="bodySmall" style={{ color: muted, fontSize: 12, fontWeight: "600" }}>
              Scan or enter card details
            </Text>
          </Stack>
        </Inline>
        <ChevronRight size={20} strokeWidth={2} color={ink} />
      </Inline>
    </Pressable>
  );
}

function CardsPageHeader({ onAdd }: { onAdd: () => void }) {
  return (
    <Inline
      align="center"
      justify="space-between"
      style={{
        width: "100%",
        paddingBottom: 2,
        backgroundColor: visualTokens.screen.background,
      }}
    >
      <Text
        variant="headingMedium"
        style={{
          color: ink,
          fontSize: 28,
          lineHeight: 34,
          fontWeight: "800",
          letterSpacing: -0.4,
        }}
      >
        My Cards
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Add card"
        onPress={onAdd}
        style={({ pressed }) => ({
          width: 42,
          height: 42,
          borderRadius: 21,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFFFFF",
          borderWidth: 1,
          borderColor: "rgba(203,213,225,0.72)",
          opacity: pressed ? 0.7 : 1,
          ...visualTokens.cards.subtleShadow,
        })}
      >
        <Plus size={22} strokeWidth={2.1} color={ink} />
      </Pressable>
    </Inline>
  );
}

function EmptyCardsView({ metrics, onAdd }: { metrics: CardsMetrics; onAdd: () => void }) {
  return (
    <Stack gap="md">
      <View
        style={{
          height: metrics.cardHeight,
          borderRadius: 12,
          borderWidth: 2,
          borderStyle: "dashed",
          borderColor: border,
          backgroundColor: cardSurface,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          variant="label"
          align="center"
          style={{ color: muted, fontSize: 13, fontWeight: "700" }}
        >
          No Gift Cards in Wallet
        </Text>
      </View>
      <AddCardRow height={metrics.addCardHeight} onPress={onAdd} />
    </Stack>
  );
}

function PopulatedCardsView({
  cards,
  metrics,
  onAdd,
  onSelect,
}: {
  cards: CardInventoryItem[];
  metrics: CardsMetrics;
  onAdd: () => void;
  onSelect: (card: CardInventoryItem) => void;
}) {
  return (
    <Stack gap="md">
      <Stack gap="sm">
        {cards.map((card) => (
          <CardFace
            key={card.id}
            card={card}
            height={metrics.cardHeight}
            onPress={() => onSelect(card)}
          />
        ))}
      </Stack>
      <AddCardRow height={metrics.addCardHeight} onPress={onAdd} />
    </Stack>
  );
}

function CircleHeaderButton({
  label,
  onPress,
  children,
}: {
  label: string;
  onPress: () => void;
  children: ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: 42,
        height: 42,
        borderRadius: 21,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "rgba(203,213,225,0.72)",
        opacity: pressed ? 0.72 : 1,
      })}
    >
      {children}
    </Pressable>
  );
}

const activeActivityRows = [
  {
    id: "completed-1",
    title: "Visa Gift Card",
    status: "Completed",
    time: "Today, 9:41 AM",
    amount: "+102.4 XRP",
    tone: success,
  },
  {
    id: "processing",
    title: "Visa Gift Card",
    status: "Processing",
    time: "Today, 9:32 AM",
    amount: "+41.2 XRP",
    tone: warning,
  },
  {
    id: "completed-2",
    title: "Visa Gift Card",
    status: "Completed",
    time: "Yesterday, 11:03 PM",
    amount: "+31.6 XRP",
    tone: success,
  },
];

function MiniLogoTile() {
  return (
    <View
      style={{
        width: 41,
        height: 41,
        borderRadius: 6,
        backgroundColor: "#F8FAFC",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <BrandLogo brand="visa" compact />
    </View>
  );
}

function ActivitySection() {
  return (
    <Stack gap="sm">
      <Inline align="center" justify="space-between">
        <Text
          variant="label"
          style={{ color: ink, fontSize: 14, fontWeight: "800", letterSpacing: 0.28 }}
        >
          Recent Activity
        </Text>
        <Text
          variant="label"
          style={{ color: teal, fontSize: 14, fontWeight: "800", letterSpacing: 0.28 }}
        >
          View All
        </Text>
      </Inline>
      <Surface
        variant="elevated"
        padding="sm"
        radius="lg"
        border="default"
        style={{ backgroundColor: surface, borderColor: border, borderRadius: 10 }}
      >
        <Stack gap="none">
          {activeActivityRows.map((row, index) => (
            <Inline
              key={row.id}
              align="center"
              justify="space-between"
              gap="sm"
              style={{
                paddingVertical: 10,
                borderBottomWidth: index === activeActivityRows.length - 1 ? 0 : 1,
                borderBottomColor: "rgba(226,232,240,0.9)",
              }}
            >
              <Inline align="center" gap="sm" style={{ flex: 1, minWidth: 0 }}>
                <MiniLogoTile />
                <Stack gap="none" style={{ flex: 1, minWidth: 0 }}>
                  <Text variant="label" style={{ color: ink, fontSize: 13, fontWeight: "800" }}>
                    {row.title}
                  </Text>
                  <Text
                    variant="label"
                    style={{ color: row.tone, fontSize: 12, fontWeight: "800" }}
                  >
                    {row.status}
                  </Text>
                  <Text
                    variant="bodySmall"
                    style={{ color: secondary, fontSize: 11, fontWeight: "600" }}
                  >
                    {row.time}
                  </Text>
                </Stack>
              </Inline>
              <Text
                variant="label"
                align="right"
                style={{ color: teal, fontSize: 13, fontWeight: "900" }}
              >
                {row.amount}
              </Text>
            </Inline>
          ))}
        </Stack>
      </Surface>
    </Stack>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <Inline align="center" justify="space-between">
      <Text variant="label" style={{ color: ink, fontSize: 14, fontWeight: "800" }}>
        {label}
      </Text>
      <Text variant="label" align="right" style={{ color: ink, fontSize: 14, fontWeight: "800" }}>
        {value}
      </Text>
    </Inline>
  );
}

function CardDetails({ card }: { card: CardInventoryItem }) {
  const brand = card.brandKey === "best-buy" ? "Visa" : card.brand;

  return (
    <Surface
      variant="elevated"
      padding="md"
      radius="lg"
      border="default"
      style={{ backgroundColor: surface, borderColor: border, borderRadius: 10 }}
    >
      <Stack gap="lg">
        <Text variant="title" style={{ color: ink, fontSize: 18, fontWeight: "800" }}>
          Card Details
        </Text>
        <Stack gap="md">
          <DetailRow
            label="Card Number"
            value={`•••• ${card.brandKey === "best-buy" ? "3456" : card.last4}`}
          />
          <DetailRow label="Brand" value={brand} />
          <DetailRow label="Added" value={card.addedLabel} />
          <DetailRow label="Expiry" value={card.expiryLabel} />
        </Stack>
      </Stack>
    </Surface>
  );
}

function ActiveCardsHeader({ onClose }: { onClose: () => void }) {
  return (
    <Inline align="center" justify="space-between">
      <CircleHeaderButton label="Close card details" onPress={onClose}>
        <X size={21} strokeWidth={2.1} color={ink} />
      </CircleHeaderButton>
      <CircleHeaderButton label="More card actions" onPress={() => undefined}>
        <Ellipsis size={22} strokeWidth={2.1} color={ink} />
      </CircleHeaderButton>
    </Inline>
  );
}

function ActiveCardView({
  card,
  metrics,
  onClose,
  onConvert,
}: {
  card: CardInventoryItem;
  metrics: CardsMetrics;
  onClose: () => void;
  onConvert: () => void;
}) {
  return (
    <Stack gap="md">
      <ActiveCardsHeader onClose={onClose} />
      <CardFace card={card} height={metrics.heroHeight} active />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Convert Balance"
        onPress={onConvert}
        style={({ pressed }) => ({
          height: 50,
          borderRadius: 10,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: teal,
          opacity: pressed ? 0.82 : 1,
        })}
      >
        <Inline align="center" gap="sm">
          <Text variant="label" style={{ color: "#FFFFFF", fontSize: 15, fontWeight: "800" }}>
            Convert Balance
          </Text>
          <ArrowLeftRight size={17} strokeWidth={2.1} color="#FFFFFF" />
        </Inline>
      </Pressable>
      <ActivitySection />
      <CardDetails card={card} />
    </Stack>
  );
}

function ExpiredCardView({
  card,
  metrics,
  onClose,
}: {
  card: CardInventoryItem;
  metrics: CardsMetrics;
  onClose: () => void;
}) {
  return (
    <Stack gap="md">
      <ActiveCardsHeader onClose={onClose} />
      <CardFace card={card} height={metrics.heroHeight} active />
      <View
        style={{
          minHeight: 84,
          borderRadius: 10,
          paddingHorizontal: 34,
          justifyContent: "center",
          backgroundColor: "rgba(239,68,68,0.1)",
          borderWidth: 1,
          borderColor: "rgba(239,68,68,0.5)",
        }}
      >
        <Text
          variant="label"
          style={{ color: "#000000", fontSize: 15, fontWeight: "800", lineHeight: 25 }}
        >
          This card has expired and has a{"\n"}zero balance.
        </Text>
      </View>
      <View
        style={{
          minHeight: 80,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: border,
          backgroundColor: cardSurface,
          paddingHorizontal: 22,
          justifyContent: "center",
        }}
      >
        <Inline align="center" gap="lg">
          <Wallet size={26} strokeWidth={1.9} color={ink} />
          <Stack gap="xs">
            <Text variant="label" style={{ color: ink, fontSize: 16, fontWeight: "800" }}>
              Convert Balance
            </Text>
            <Text variant="bodySmall" style={{ color: muted, fontSize: 13, fontWeight: "700" }}>
              Unavailable
            </Text>
          </Stack>
        </Inline>
      </View>
      <CardDetails card={card} />
    </Stack>
  );
}

export function CardsScenario({ model, onAction, onRefresh }: CardsScenarioProps) {
  const metrics = useCardsMetrics();
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(false);

  const selectedCard = useMemo(
    () => model.inventory.find((card) => card.id === selectedCardId) ?? model.inventory[0] ?? null,
    [model.inventory, selectedCardId],
  );

  const renderState = getCardsRenderState({
    selectedCard,
    active: isActive,
    hasCards: model.state.hasCards,
  });

  const showCardsPageHeader =
    model.state.loading ||
    Boolean(model.state.error) ||
    renderState === "empty" ||
    renderState === "populated";

  function openCard(card: CardInventoryItem) {
    setSelectedCardId(card.id);
    setIsActive(true);
  }

  function closeCard() {
    setIsActive(false);
  }

  function addCard() {
    onAction("addCard");
  }

  return (
    <Stack
      gap="md"
      style={{
        flex: 1,
        width: "100%",
        maxWidth: metrics.contentWidth,
        alignSelf: "center",
        backgroundColor: visualTokens.screen.background,
        paddingTop: 0,
      }}
      testID="cards-figma-84-65"
    >
      {showCardsPageHeader ? <CardsPageHeader onAdd={addCard} /> : null}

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
      ) : renderState === "empty" ? (
        <EmptyCardsView metrics={metrics} onAdd={addCard} />
      ) : renderState === "expired" && selectedCard ? (
        <ExpiredCardView card={selectedCard} metrics={metrics} onClose={closeCard} />
      ) : renderState === "active" && selectedCard ? (
        <ActiveCardView
          card={selectedCard}
          metrics={metrics}
          onClose={closeCard}
          onConvert={() => onAction("convertCard", selectedCard)}
        />
      ) : (
        <PopulatedCardsView
          cards={model.inventory}
          metrics={metrics}
          onAdd={addCard}
          onSelect={openCard}
        />
      )}

      <Text variant="bodySmall" style={{ height: 0, opacity: 0 }}>
        {figmaSsotName} {figmaSsotNode}
      </Text>
    </Stack>
  );
}
