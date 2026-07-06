export type CardsFeature = {
  title: string;
  description: string;
};

export type CardsModelInput = {
  registeredCardCount?: number;
};

export type CardsModel = {
  title: string;
  subtitle: string;
  hero: {
    title: string;
    description: string;
    primaryActionLabel: string;
    secondaryActionLabel: string;
  };
  status: {
    label: string;
    value: string;
    description: string;
  };
  features: CardsFeature[];
};

export function createCardsModel({ registeredCardCount = 0 }: CardsModelInput = {}): CardsModel {
  const hasCards = registeredCardCount > 0;

  return {
    title: "Cards",
    subtitle: "Manage gift cards before converting eligible balances into XRP.",
    hero: {
      title: hasCards ? "Card inventory is coming next" : "Add your first gift card",
      description: hasCards
        ? "Saved card management will appear here once card inventory is connected to the backend."
        : "Start by registering a prepaid card, checking its balance, and reviewing a conversion quote.",
      primaryActionLabel: "Add Card",
      secondaryActionLabel: "View Activity",
    },
    status: {
      label: "Saved card inventory",
      value: hasCards ? `${registeredCardCount}` : "Coming soon",
      description:
        "The current API supports card registration and balance checks. A saved-card list endpoint has not been added yet.",
    },
    features: [
      {
        title: "Register card",
        description: "Add an open-loop or store gift card and securely reference its details.",
      },
      {
        title: "Check balance",
        description: "Confirm available card value before generating a conversion quote.",
      },
      {
        title: "Convert to XRP",
        description: "Move eligible net value through the quote and conversion flow.",
      },
    ],
  };
}
