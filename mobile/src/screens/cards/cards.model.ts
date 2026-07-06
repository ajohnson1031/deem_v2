export type CardsActionKey = "addCard" | "scan" | "activity";

export type CardsAction = {
  key: CardsActionKey;
  label: string;
  description: string;
};

export type CardInventoryItem = {
  id: string;
  brand: string;
  last4: string;
  type: "OPEN_LOOP" | "STORE";
  balanceLabel: string;
  statusLabel: string;
  tone: "neutral" | "good" | "warn" | "bad";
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
  };
  actions: CardsAction[];
  inventory: CardInventoryItem[];
  summary: {
    label: string;
    value: string;
    description: string;
  }[];
  empty: {
    title: string;
    description: string;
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
    },
    {
      id: "amazon-7788",
      brand: "Amazon",
      last4: "7788",
      type: "STORE",
      balanceLabel: "$42.16",
      statusLabel: "Store card",
      tone: "neutral",
    },
  ];

  return {
    title: "Cards",
    subtitle: "Add, review, and convert eligible gift card balances into XRP.",
    hero: {
      label: "Available Card Value",
      value: "$142.16",
      description: refreshing ? "Refreshing card inventory…" : "Across 2 saved cards",
    },
    actions: [
      {
        key: "addCard",
        label: "Add Card",
        description: "Register a gift card manually.",
      },
      {
        key: "scan",
        label: "Scan Card",
        description: "Capture card details with the camera flow.",
      },
      {
        key: "activity",
        label: "Activity",
        description: "Track card conversion progress.",
      },
    ],
    inventory,
    summary: [
      {
        label: "Ready",
        value: "1",
        description: "Open-loop card ready for conversion.",
      },
      {
        label: "Store",
        value: "1",
        description: "Closed-loop card pending provider support.",
      },
      {
        label: "Limits",
        value: "$250",
        description: "Current per-conversion limit.",
      },
    ],
    empty: {
      title: "No cards yet",
      description: "Add a gift card to start your first XRP conversion.",
    },
    state: {
      loading,
      refreshing,
      error,
      hasCards: inventory.length > 0,
    },
  };
}
