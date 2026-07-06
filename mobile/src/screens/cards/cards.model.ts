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
  headerActionLabel: string;
  inventoryTitle: string;
  inventorySubtitle: string;
  refreshLabel: string;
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
      helper: "Eligible for conversion.",
    },
    {
      id: "amazon-7788",
      brand: "Amazon",
      last4: "7788",
      type: "STORE",
      balanceLabel: "$42.16",
      statusLabel: "Store card",
      tone: "neutral",
      helper: "Provider support pending.",
    },
  ];

  return {
    title: "Cards",
    subtitle: "Review saved gift cards and eligible balances.",
    headerActionLabel: "Add card",
    inventoryTitle: "Saved Cards",
    inventorySubtitle: refreshing ? "Refreshing saved cards…" : "2 saved cards",
    refreshLabel: "Refresh",
    inventory,
    empty: {
      title: "No cards yet",
      description: "Tap the add icon to register your first gift card.",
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
