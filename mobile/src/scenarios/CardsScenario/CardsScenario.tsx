import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  View,
  useWindowDimensions,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from "react-native";
import { ChevronRight, CreditCard, Plus, Trash2, X } from "lucide-react-native";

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
const cardSurface = "#F6F7FA";
const teal = "#14B8A6";
const error = "#EF4444";
const visaBlue = "#174FD6";
const visaDeep = "#0B2F7A";
const targetRed = "#EF4444";
const targetDeep = "#8B0E18";

type CardsRenderState = "empty" | "populated";

const CARDS_PER_PAGE = 3;
const STACK_CARD_HEIGHT = 220;
const STACK_CARD_PEEK = 74;

const stackCardPalette: Record<CardBrandKey, { base: string; glow: string }> = {
  visa: { base: visaBlue, glow: visaDeep },
  amazon: { base: "#1F2937", glow: "#0F172A" },
  target: { base: targetRed, glow: targetDeep },
  "best-buy": { base: "#1C1C1C", glow: "#050505" },
  generic: { base: "#334155", glow: "#1E293B" },
};

function chunk<T>(items: T[], size: number): T[][] {
  const pages: T[][] = [];

  for (let i = 0; i < items.length; i += size) {
    pages.push(items.slice(i, i + size));
  }

  return pages;
}

type CardsMetrics = {
  contentWidth: number;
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
    addCardHeight: Math.round(80 * scale),
    scale,
  };
}

function getCardsRenderState({ hasCards }: { hasCards: boolean }): CardsRenderState {
  return hasCards ? "populated" : "empty";
}

function cardShadow() {
  return visualTokens.cards?.subtleShadow ?? {};
}

function BrandLogo({
  brand,
  brandName,
  dark = false,
  compact = false,
}: {
  brand: CardBrandKey;
  brandName?: string;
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

  if (brand === "best-buy") {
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

  return <GenericBrandMark brandName={brandName} dark={dark} compact={compact} />;
}

function GenericBrandMark({
  brandName,
  dark,
  compact,
}: {
  brandName?: string;
  dark?: boolean;
  compact?: boolean;
}) {
  const size = compact ? 32 : 44;

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: dark ? "rgba(255,255,255,0.16)" : ink,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        variant="headingMedium"
        style={{
          color: "#FFFFFF",
          fontSize: compact ? 14 : 18,
          fontWeight: "800",
        }}
      >
        {(brandName ?? "").trim().charAt(0).toUpperCase() || "?"}
      </Text>
    </View>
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
          height: 140,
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

function CardsExplainerCard() {
  return (
    <View style={{ borderRadius: 18, padding: 18, backgroundColor: "#0F2A3D" }}>
      <Text variant="label" style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "800" }}>
        Turn gift cards into cash
      </Text>
      <Text
        variant="bodySmall"
        style={{ color: "rgba(255,255,255,0.75)", fontSize: 12.5, marginTop: 4, lineHeight: 17 }}
      >
        Scan a card to check its balance, then convert it to XRP and cash out.
      </Text>
    </View>
  );
}

function PaginationDots({ count, activeIndex }: { count: number; activeIndex: number }) {
  if (count <= 1) return null;

  return (
    <Inline align="center" justify="center" gap="xs">
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          style={{
            width: index === activeIndex ? 16 : 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: index === activeIndex ? teal : border,
          }}
        />
      ))}
    </Inline>
  );
}

function StackDetailRow({ label, value }: { label: string; value: string }) {
  return (
    <Inline align="center" justify="space-between" style={{ paddingVertical: 7 }}>
      <Text variant="bodySmall" style={{ color: "rgba(255,255,255,0.65)", fontSize: 12 }}>
        {label}
      </Text>
      <Text
        variant="label"
        align="right"
        style={{ color: "#FFFFFF", fontSize: 12.5, fontWeight: "700" }}
      >
        {value}
      </Text>
    </Inline>
  );
}

function StackCard({
  card,
  marginTop,
  isActive,
  onToggle,
  onConvert,
  onRemove,
}: {
  card: CardInventoryItem;
  marginTop: number;
  isActive: boolean;
  onToggle: () => void;
  onConvert: () => void;
  onRemove: () => void;
}) {
  const palette = stackCardPalette[card.brandKey];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${card.networkLabel} ending in ${card.last4}`}
      onPress={onToggle}
      style={({ pressed }) => ({
        marginTop,
        zIndex: isActive ? 5 : 1,
        opacity: pressed ? 0.94 : 1,
      })}
    >
      <View
        style={{
          borderRadius: 18,
          padding: 18,
          minHeight: STACK_CARD_HEIGHT,
          backgroundColor: palette.base,
          justifyContent: "space-between",
          overflow: "hidden",
          ...cardShadow(),
        }}
      >
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            right: -60,
            top: -60,
            width: 200,
            height: 200,
            borderRadius: 100,
            backgroundColor: palette.glow,
            opacity: 0.45,
          }}
        />

        <Inline align="center" justify="space-between">
          <BrandLogo brand={card.brandKey} brandName={card.brand} dark compact />
          <Text
            style={{
              color: "rgba(255,255,255,0.85)",
              fontSize: 12,
              letterSpacing: 1.2,
              fontWeight: "600",
            }}
          >
            •••• {card.last4}
          </Text>
        </Inline>

        <Inline align="flex-end" justify="space-between" style={{ marginTop: 14 }}>
          <Stack gap="none">
            <Text
              style={{
                fontSize: 9.5,
                color: "rgba(255,255,255,0.65)",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              Balance
            </Text>
            <Text
              variant="title"
              style={{
                fontSize: 24,
                lineHeight: 28,
                fontWeight: "800",
                color: "#FFFFFF",
                marginTop: 2,
                opacity: card.canConvert ? 1 : 0.5,
              }}
            >
              {card.balanceLabel}
            </Text>
          </Stack>
          {card.brandKey === "visa" ? (
            <View style={{ width: 30, height: 22, borderRadius: 5, backgroundColor: "#E4C989" }} />
          ) : null}
        </Inline>

        {isActive ? (
          <View style={{ marginTop: 18 }}>
            <View
              style={{ borderTopWidth: 1, borderColor: "rgba(255,255,255,0.2)", marginBottom: 14 }}
            />
            <StackDetailRow label="Card Type" value="Gift Card" />
            <StackDetailRow label="Added" value={card.addedLabel} />
            <StackDetailRow label="Status" value={card.statusLabel} />
            <Inline gap="sm" style={{ marginTop: 14 }}>
              {card.canConvert ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Convert Balance"
                  onPress={onConvert}
                  style={({ pressed }) => ({
                    flex: 1,
                    borderRadius: 11,
                    paddingVertical: 11,
                    alignItems: "center",
                    backgroundColor: "rgba(255,255,255,0.95)",
                    opacity: pressed ? 0.82 : 1,
                  })}
                >
                  <Text style={{ fontSize: 12.5, fontWeight: "800", color: ink }}>Convert</Text>
                </Pressable>
              ) : null}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Remove card"
                onPress={onRemove}
                style={({ pressed }) => ({
                  flex: 1,
                  borderRadius: 11,
                  paddingVertical: 11,
                  alignItems: "center",
                  backgroundColor: "rgba(239,68,68,0.22)",
                  borderWidth: 1,
                  borderColor: "rgba(239,68,68,0.5)",
                  opacity: pressed ? 0.82 : 1,
                })}
              >
                <Text style={{ fontSize: 12.5, fontWeight: "800", color: "#FFFFFF" }}>
                  {card.canConvert ? "Remove" : "Remove Card"}
                </Text>
              </Pressable>
            </Inline>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

function StackPage({
  cards,
  activeCardId,
  onToggle,
  onConvert,
  onRemove,
}: {
  cards: CardInventoryItem[];
  activeCardId: string | null;
  onToggle: (card: CardInventoryItem) => void;
  onConvert: (card: CardInventoryItem) => void;
  onRemove: (card: CardInventoryItem) => void;
}) {
  return (
    <Stack gap="none">
      {cards.map((card, index) => {
        const isActive = card.id === activeCardId;
        const prevIsActive = index > 0 && cards[index - 1].id === activeCardId;
        const marginTop =
          index === 0 ? 0 : prevIsActive ? 18 : -(STACK_CARD_HEIGHT - STACK_CARD_PEEK);

        return (
          <StackCard
            key={card.id}
            card={card}
            marginTop={marginTop}
            isActive={isActive}
            onToggle={() => onToggle(card)}
            onConvert={() => onConvert(card)}
            onRemove={() => onRemove(card)}
          />
        );
      })}
      <View style={{ height: 64 }} />
    </Stack>
  );
}

function CardStack({
  cards,
  metrics,
  activeCardId,
  onToggle,
  onConvert,
  onRemove,
}: {
  cards: CardInventoryItem[];
  metrics: CardsMetrics;
  activeCardId: string | null;
  onToggle: (card: CardInventoryItem) => void;
  onConvert: (card: CardInventoryItem) => void;
  onRemove: (card: CardInventoryItem) => void;
}) {
  const scrollRef = useRef<ScrollView>(null);
  const [page, setPage] = useState(0);
  const pages = useMemo(() => chunk(cards, CARDS_PER_PAGE), [cards]);

  const activePageIndex = useMemo(() => {
    if (!activeCardId) return -1;
    return pages.findIndex((pageCards) => pageCards.some((card) => card.id === activeCardId));
  }, [pages, activeCardId]);

  // A deep-linked/expanded card may live on a page the user hasn't swiped
  // to yet — snap the stack to that page whenever it changes.
  useEffect(() => {
    if (activePageIndex < 0 || activePageIndex === page) return;
    setPage(activePageIndex);
    scrollRef.current?.scrollTo({ x: activePageIndex * metrics.contentWidth, animated: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePageIndex, metrics.contentWidth]);

  function onMomentumScrollEnd(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const nextPage = Math.round(event.nativeEvent.contentOffset.x / metrics.contentWidth);
    setPage(clamp(nextPage, 0, pages.length - 1));
  }

  if (pages.length <= 1) {
    return (
      <StackPage
        cards={cards}
        activeCardId={activeCardId}
        onToggle={onToggle}
        onConvert={onConvert}
        onRemove={onRemove}
      />
    );
  }

  return (
    <Stack gap="sm">
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        style={{ width: metrics.contentWidth }}
      >
        {pages.map((pageCards, pageIndex) => (
          <View key={pageIndex} style={{ width: metrics.contentWidth }}>
            <StackPage
              cards={pageCards}
              activeCardId={activeCardId}
              onToggle={onToggle}
              onConvert={onConvert}
              onRemove={onRemove}
            />
          </View>
        ))}
      </ScrollView>
      <PaginationDots count={pages.length} activeIndex={page} />
      <Text variant="bodySmall" align="center" style={{ color: muted, fontSize: 10.5 }}>
        Swipe, or use the dots, to see more cards
      </Text>
    </Stack>
  );
}

function PopulatedCardsView({
  cards,
  metrics,
  activeCardId,
  onToggle,
  onConvert,
  onRemove,
}: {
  cards: CardInventoryItem[];
  metrics: CardsMetrics;
  activeCardId: string | null;
  onToggle: (card: CardInventoryItem) => void;
  onConvert: (card: CardInventoryItem) => void;
  onRemove: (card: CardInventoryItem) => void;
}) {
  return (
    <Stack gap="md">
      <CardsExplainerCard />
      <CardStack
        cards={cards}
        metrics={metrics}
        activeCardId={activeCardId}
        onToggle={onToggle}
        onConvert={onConvert}
        onRemove={onRemove}
      />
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

function RemoveCardConfirm({
  card,
  onCancel,
  onConfirm,
}: {
  card: CardInventoryItem;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <Surface
      variant="elevated"
      padding="lg"
      radius="lg"
      border="none"
      style={{ borderRadius: 14, alignItems: "center", ...visualTokens.cards.subtleShadow }}
    >
      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: 26,
          backgroundColor: "#FEF2F2",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 14,
        }}
      >
        <Trash2 size={24} strokeWidth={2} color={error} />
      </View>

      <Text
        variant="label"
        align="center"
        style={{ fontSize: 15, fontWeight: "800", color: ink, marginBottom: 6 }}
      >
        Remove this card?
      </Text>
      <Text
        variant="bodySmall"
        align="center"
        style={{ color: secondary, fontSize: 11.5, lineHeight: 17, maxWidth: 260 }}
      >
        {card.brand} •••• {card.last4} will be removed from My Cards. Past conversions stay in your
        Activity history.
      </Text>

      <Button variant="danger" onPress={onConfirm} fullWidth style={{ marginTop: 18 }}>
        Remove Card
      </Button>
      <Button variant="secondary" onPress={onCancel} fullWidth style={{ marginTop: 10 }}>
        Cancel
      </Button>
    </Surface>
  );
}

export function CardsScenario({
  model,
  initialOpenCardId,
  onAction,
  onRefresh,
}: CardsScenarioProps) {
  const metrics = useCardsMetrics();
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [cardPendingRemoval, setCardPendingRemoval] = useState<CardInventoryItem | null>(null);
  const [openedDeepLinkId, setOpenedDeepLinkId] = useState<string | null>(null);

  // Cards load asynchronously, so the deep-linked card may not be in
  // model.inventory on the first render — expand it as soon as it shows up,
  // once, so the user isn't bounced back to the collapsed stack on a later
  // refresh.
  useEffect(() => {
    if (!initialOpenCardId || initialOpenCardId === openedDeepLinkId) return;
    if (!model.inventory.some((card) => card.id === initialOpenCardId)) return;

    setOpenedDeepLinkId(initialOpenCardId);
    setActiveCardId(initialOpenCardId);
  }, [initialOpenCardId, model.inventory, openedDeepLinkId]);

  const renderState = getCardsRenderState({ hasCards: model.state.hasCards });
  const showCardsPageHeader = !cardPendingRemoval;

  function addCard() {
    onAction("addCard");
  }

  function toggleCard(card: CardInventoryItem) {
    setActiveCardId((current) => (current === card.id ? null : card.id));
  }

  function convertCard(card: CardInventoryItem) {
    onAction("convertCard", card);
  }

  function startRemoveCard(card: CardInventoryItem) {
    setCardPendingRemoval(card);
  }

  function cancelRemoveCard() {
    setCardPendingRemoval(null);
  }

  function confirmRemoveCard() {
    if (!cardPendingRemoval) return;

    onAction("removeCard", cardPendingRemoval);
    if (activeCardId === cardPendingRemoval.id) setActiveCardId(null);
    setCardPendingRemoval(null);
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
      ) : cardPendingRemoval ? (
        <Stack gap="md">
          <Inline align="center">
            <CircleHeaderButton label="Cancel remove" onPress={cancelRemoveCard}>
              <X size={21} strokeWidth={2.1} color={ink} />
            </CircleHeaderButton>
          </Inline>
          <RemoveCardConfirm
            card={cardPendingRemoval}
            onCancel={cancelRemoveCard}
            onConfirm={confirmRemoveCard}
          />
        </Stack>
      ) : renderState === "empty" ? (
        <EmptyCardsView metrics={metrics} onAdd={addCard} />
      ) : (
        <PopulatedCardsView
          cards={model.inventory}
          metrics={metrics}
          activeCardId={activeCardId}
          onToggle={toggleCard}
          onConvert={convertCard}
          onRemove={startRemoveCard}
        />
      )}

      <Text variant="bodySmall" style={{ height: 0, opacity: 0 }}>
        {figmaSsotName} {figmaSsotNode}
      </Text>
    </Stack>
  );
}
