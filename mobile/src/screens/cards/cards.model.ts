export type CardsActionKey = "addCard";

export type CardInventoryItem = {
  id: string;
  brand: string;
  last4: string;
  type: "OPEN_LOOP" | "STORE";
  balanceLabel: string;
  statusLabel: string;
  tone: "neutral" | "good" | "warn" | "bad";
  helper: string;
};

export type CardsModelInput = {
  loading?: boolean;
  refreshing?: boolean;
  error?: string | null;
};

export type CardsModel = {
  title: string;
  subtitle: string;
  hero: {
    label: string;
    value: string;
    description: string;
    ctaLabel: string;
  };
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

export function createCardsModel({
  loading = false,
  refreshing = false,
  error = null,
}: CardsModelInput = {}): CardsModel {
  const inventory: CardInventoryItem[] = [
    {
      id: "visa-1234",
      brand: "Visa Gift Card",
      last4: "1234",
      type: "OPEN_LOOP",
      balanceLabel: "$100.00",
      statusLabel: "Ready",
      tone: "good",
      helper: "Open-loop card ready for conversion.",
    },
    {
      id: "amazon-7788",
      brand: "Amazon",
      last4: "7788",
      type: "STORE",
      balanceLabel: "$42.16",
      statusLabel: "Store card",
      tone: "neutral",
      helper: "Store-card support depends on provider availability.",
    },
  ];

  return {
    title: "Cards",
    subtitle: "Review saved gift cards and add a new card when you are ready to convert.",
    hero: {
      label: "Saved card value",
      value: "$142.16",
      description: refreshing ? "Refreshing card inventory…" : "Across 2 saved cards",
      ctaLabel: "Add Card",
    },
    inventory,
    empty: {
      title: "No cards yet",
      description: "Add a gift card to start your first XRP conversion.",
      actionLabel: "Add Card",
    },
    state: {
      loading,
      refreshing,
      error,
      hasCards: inventory.length > 0,
    },
  };
}
