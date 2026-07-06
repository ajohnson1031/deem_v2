import type { Meta, StoryObj } from "@storybook/react";

import { createCardsModel } from "@/src/screens/cards";

import { CardsScenario } from "./CardsScenario";

const noop = () => undefined;

const meta = {
  title: "Scenarios/Cards",
  component: CardsScenario,
} satisfies Meta<typeof CardsScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createCardsModel(),
    onAction: noop,
    onRefresh: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createCardsModel({ loading: true }),
    onAction: noop,
    onRefresh: noop,
  },
};

export const Error: Story = {
  args: {
    model: createCardsModel({ error: "Unable to load saved cards." }),
    onAction: noop,
    onRefresh: noop,
  },
};

export const Empty: Story = {
  args: {
    model: {
      ...createCardsModel(),
      inventory: [],
      inventorySubtitle: "No saved cards",
      state: {
        ...createCardsModel().state,
        hasCards: false,
      },
    },
    onAction: noop,
    onRefresh: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: {
      ...createCardsModel(),
      subtitle:
        "This intentionally long subtitle validates wrapping behavior across the saved gift-card inventory screen.",
      inventorySubtitle: "3 saved cards with long metadata",
      inventory: [
        ...createCardsModel().inventory,
        {
          id: "long-store-card",
          brand: "Very Long Store Gift Card Brand Name",
          last4: "9999",
          type: "STORE",
          balanceLabel: "$999.99",
          statusLabel: "Provider pending",
          tone: "warn",
          helper:
            "This intentionally long helper validates wrapping behavior for card metadata and provider status copy.",
        },
      ],
    },
    onAction: noop,
    onRefresh: noop,
  },
};
