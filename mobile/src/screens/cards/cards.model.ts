export type CardsActionKey = "addCard" | "convertCard";

export type CardInventoryItem = {
  id: string;
  brand: string;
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
};

export type CardsModelInput = {
  loading?: boolean;
  refreshing?: boolean;
  error?: string | null;
  showEmpty?: boolean;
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

function normalizeBrandLabel(brand: string) {
  if (brand.toUpperCase() === "VISA") return "Visa";
  if (brand.toUpperCase() === "BEST BUY") return "Best Buy";

  return brand
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function createInventory(refreshing: boolean): CardInventoryItem[] {
  const convertActionLabel = refreshing ? "Updating..." : "Convert";

  return [
    {
      id: "visa-1234",
      brand: "Visa",
      last4: "1234",
      networkLabel: "Visa Gift Card",
      balanceLabel: "$125.00",
      balanceCaption: "Available balance",
      statusLabel: refreshing ? "Checking balance" : "Ready to convert",
      tone: refreshing ? "neutral" : "good",
      canConvert: true,
      convertActionLabel,
      convertActionDisabled: refreshing,
    },
    {
      id: "amazon-5678",
      brand: "Amazon",
      last4: "5678",
      networkLabel: "Amazon Gift Card",
      balanceLabel: "$41.00",
      balanceCaption: "Available balance",
      statusLabel: refreshing ? "Checking balance" : "Ready to convert",
      tone: refreshing ? "neutral" : "good",
      canConvert: true,
      convertActionLabel,
      convertActionDisabled: refreshing,
    },
    {
      id: "target-9012",
      brand: "Target",
      last4: "9012",
      networkLabel: "Target Gift Card",
      balanceLabel: "$25.00",
      balanceCaption: "Available balance",
      statusLabel: refreshing ? "Checking balance" : "Ready to convert",
      tone: refreshing ? "neutral" : "good",
      canConvert: true,
      convertActionLabel,
      convertActionDisabled: refreshing,
    },
    {
      id: "best-buy-3456",
      brand: "Best Buy",
      last4: "3456",
      networkLabel: "Best Buy Gift Card",
      balanceLabel: "$0.00",
      balanceCaption: "No available balance",
      statusLabel: "Expired",
      statusHelper: "This card can’t be converted.",
      tone: "bad",
      canConvert: false,
      convertActionDisabled: true,
    },
  ].map((card) => ({
    ...card,
    brand: normalizeBrandLabel(card.brand),
  }));
}

export function createCardsModel({
  loading = false,
  refreshing = false,
  error = null,
  showEmpty = false,
}: CardsModelInput = {}): CardsModel {
  const inventory = showEmpty ? [] : createInventory(refreshing);

  return {
    title: "My Cards",
    headerActionLabel: "Add card",
    convertLabel: refreshing ? "Updating..." : "Convert",
    inventory,
    empty: {
      title: "No gift cards yet",
      description: "Add a Visa, Amazon, Target, or Best Buy gift card to start a conversion.",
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
