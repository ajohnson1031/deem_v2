export type CardsActionKey = "addCard" | "convertCard";

export type CardBrandKey = "visa" | "amazon" | "target" | "best-buy";

export type CardInventoryItem = {
  id: string;
  brand: string;
  brandKey: CardBrandKey;
  last4: string;
  networkLabel: string;
  balanceLabel: string;
  balanceCaption: string;
  statusLabel: string;
  statusHelper?: string;
  convertActionLabel?: string;
  convertActionDisabled: boolean;
  tone: "neutral" | "good" | "warn" | "bad";
  canConvert: boolean;
  addedLabel: string;
  expiryLabel: string;
};

export type CardsModelInput = {
  loading?: boolean;
  refreshing?: boolean;
  error?: string | null;
  showEmpty?: boolean;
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

function createInventory(refreshing: boolean): CardInventoryItem[] {
  const convertActionLabel = refreshing ? "Updating..." : "Convert";

  return [
    {
      id: "visa-1234",
      brand: "Visa",
      brandKey: "visa",
      last4: "1234",
      networkLabel: "Visa Gift Card",
      balanceLabel: "$82.50",
      balanceCaption: "Balance",
      statusLabel: refreshing ? "Checking balance" : "Ready to convert",
      tone: refreshing ? "neutral" : "good",
      canConvert: true,
      convertActionLabel,
      convertActionDisabled: refreshing,
      addedLabel: "May 12, 2023",
      expiryLabel: "May 12, 2024",
    },
    {
      id: "amazon-5678",
      brand: "Amazon",
      brandKey: "amazon",
      last4: "5678",
      networkLabel: "Amazon Gift Card",
      balanceLabel: "$41.00",
      balanceCaption: "Balance",
      statusLabel: refreshing ? "Checking balance" : "Ready to convert",
      tone: refreshing ? "neutral" : "good",
      canConvert: true,
      convertActionLabel,
      convertActionDisabled: refreshing,
      addedLabel: "May 12, 2023",
      expiryLabel: "May 12, 2024",
    },
    {
      id: "target-9012",
      brand: "Target",
      brandKey: "target",
      last4: "9012",
      networkLabel: "Target Gift Card",
      balanceLabel: "$25.00",
      balanceCaption: "Balance",
      statusLabel: refreshing ? "Checking balance" : "Ready to convert",
      tone: refreshing ? "neutral" : "good",
      canConvert: true,
      convertActionLabel,
      convertActionDisabled: refreshing,
      addedLabel: "May 12, 2023",
      expiryLabel: "May 12, 2024",
    },
    {
      id: "best-buy-3456",
      brand: "Best Buy",
      brandKey: "best-buy",
      last4: "3456",
      networkLabel: "Best Buy Gift Card",
      balanceLabel: "$0.00",
      balanceCaption: "Balance",
      statusLabel: "Expired",
      statusHelper: "This card has expired and has a zero balance.",
      tone: "bad",
      canConvert: false,
      convertActionDisabled: true,
      addedLabel: "May 12, 2023",
      expiryLabel: "May 12, 2024",
    },
  ];
}

export function createCardsModel({
  loading = false,
  refreshing = false,
  error = null,
  showEmpty = false,
}: CardsModelInput = {}): CardsModel {
  const inventory = showEmpty ? [] : createInventory(refreshing);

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
