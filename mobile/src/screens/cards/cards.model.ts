import type { GiftCardDto } from "@/src/lib/contracts";

export type CardsActionKey = "addCard" | "convertCard" | "removeCard";

export type CardBrandKey = "visa" | "amazon" | "target" | "best-buy" | "generic";

export type CardInventoryItem = {
  id: string;
  brand: string;
  brandKey: CardBrandKey;
  last4: string;
  networkLabel: string;
  balanceCents: number;
  balanceLabel: string;
  balanceCaption: string;
  statusLabel: string;
  statusHelper?: string;
  convertActionLabel?: string;
  convertActionDisabled: boolean;
  removeActionLabel: string;
  tone: "neutral" | "good" | "warn" | "bad";
  canConvert: boolean;
  addedLabel: string;
  expiryLabel: string;
};

export type CardsModelInput = {
  giftCards?: GiftCardDto[];
  loading?: boolean;
  refreshing?: boolean;
  error?: string | null;
};

export type CardsModel = {
  figmaSsotNode: "84:65";
  figmaSsotName: "Cards Screen Intermediate States";
  title: string;
  headerActionLabel: string;
  convertLabel: string;
  inventory: CardInventoryItem[];
  empty: {
    title: string;
    description: string;
    actionLabel: string;
  };
  state: {
    loading: boolean;
    refreshing: boolean;
    error?: string | null;
    hasCards: boolean;
  };
};

function brandKeyFromBrand(brand?: string | null): CardBrandKey {
  const normalized = (brand ?? "").trim().toLowerCase();

  if (normalized === "visa") return "visa";
  if (normalized === "amazon") return "amazon";
  if (normalized === "target") return "target";
  if (normalized === "best buy" || normalized === "best-buy") return "best-buy";

  return "generic";
}

function formatUsd(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

function formatAddedLabel(createdAt?: string) {
  if (!createdAt) return "—";

  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
}

function createInventory(giftCards: GiftCardDto[], refreshing: boolean): CardInventoryItem[] {
  const convertActionLabel = refreshing ? "Updating..." : "Convert";

  return giftCards.map((card) => {
    const balanceCents = card.balanceCents ?? 0;
    const hasBalance = balanceCents > 0;
    const brand = card.brand ?? "Gift Card";

    return {
      id: card.id,
      brand,
      brandKey: brandKeyFromBrand(card.brand),
      last4: card.last4 ?? "0000",
      networkLabel: `${brand} Gift Card`,
      balanceCents,
      balanceLabel: formatUsd(balanceCents),
      balanceCaption: "Balance",
      statusLabel: !hasBalance
        ? "Fully converted"
        : refreshing
          ? "Checking balance"
          : "Ready to convert",
      statusHelper: !hasBalance
        ? "This card has been fully converted and has a zero balance."
        : undefined,
      tone: !hasBalance ? "bad" : refreshing ? "neutral" : "good",
      canConvert: hasBalance,
      convertActionLabel: hasBalance ? convertActionLabel : undefined,
      convertActionDisabled: refreshing || !hasBalance,
      removeActionLabel: "Remove Card",
      addedLabel: formatAddedLabel(card.createdAt),
      expiryLabel: "No expiration",
    };
  });
}

export function createCardsModel({
  giftCards = [],
  loading = false,
  refreshing = false,
  error = null,
}: CardsModelInput = {}): CardsModel {
  const inventory = createInventory(giftCards, refreshing);

  return {
    figmaSsotNode: "84:65",
    figmaSsotName: "Cards Screen Intermediate States",
    title: "My Cards",
    headerActionLabel: "Add card",
    convertLabel: refreshing ? "Updating..." : "Convert",
    inventory,
    empty: {
      title: "No Gift Cards in Wallet",
      description: "Add a gift card to begin converting balances to XRP.",
      actionLabel: "Add a Gift Card",
    },
    state: {
      loading,
      refreshing,
      error,
      hasCards: inventory.length > 0,
    },
  };
}
