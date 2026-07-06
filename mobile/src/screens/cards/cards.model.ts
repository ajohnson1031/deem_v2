export type CardsActionKey = "addCard" | "convertCard";

export type CardInventoryItem = {
  id: string;
  brand: string;
  last4: string;
  networkLabel: string;
  balanceLabel: string;
  balanceCaption: string;
  statusLabel: string;
  tone: "neutral" | "good" | "warn" | "bad";
  canConvert: boolean;
};

export type CardsModelInput = {
  loading?: boolean;
  refreshing?: boolean;
  error?: string | null;
};

export type CardsModel = {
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

export function createCardsModel({
  loading = false,
  refreshing = false,
  error = null,
}: CardsModelInput = {}): CardsModel {
  const inventory: CardInventoryItem[] = [
    {
      id: "visa-1234",
      brand: "VISA",
      last4: "1234",
      networkLabel: "Visa Gift Card",
      balanceLabel: "$82.50",
      balanceCaption: "Balance",
      statusLabel: "Ready",
      tone: "good",
      canConvert: true,
    },
    {
      id: "amazon-5678",
      brand: "amazon",
      last4: "5678",
      networkLabel: "Amazon Gift Card",
      balanceLabel: "$41.00",
      balanceCaption: "Balance",
      statusLabel: "Ready",
      tone: "good",
      canConvert: true,
    },
    {
      id: "target-9012",
      brand: "TARGET",
      last4: "9012",
      networkLabel: "Target Gift Card",
      balanceLabel: "$25.00",
      balanceCaption: "Balance",
      statusLabel: "Ready",
      tone: "good",
      canConvert: true,
    },
    {
      id: "best-buy-3456",
      brand: "BEST BUY",
      last4: "3456",
      networkLabel: "Best Buy Gift Card",
      balanceLabel: "$0.00",
      balanceCaption: "Balance",
      statusLabel: "Expired",
      tone: "bad",
      canConvert: false,
    },
  ];

  return {
    title: "My Cards",
    headerActionLabel: "Add card",
    convertLabel: refreshing ? "Refreshing" : "Convert",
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
