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
    model: createCardsModel({
      loading: true,
    }),
    onAction: noop,
    onRefresh: noop,
  },
};

export const Empty: Story = {
  args: {
    model: {
      ...createCardsModel(),
      inventory: [],
      hero: {
        label: "Available Card Value",
        value: "$0.00",
        description: "No saved cards yet",
      },
      state: {
        loading: false,
        refreshing: false,
        error: null,
        hasCards: false,
      },
    },
    onAction: noop,
    onRefresh: noop,
  },
};

export const Error: Story = {
  args: {
    model: createCardsModel({
      error: "Unable to load saved card inventory.",
    }),
    onAction: noop,
    onRefresh: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: {
      ...createCardsModel({
        refreshing: true,
        error: "Background refresh had a transient issue, but cached cards are still visible.",
      }),
      inventory: [
        {
          id: "visa-long",
          brand: "Very Long Visa Gift Card Brand Name For Layout Validation",
          last4: "1234",
          type: "OPEN_LOOP",
          balanceLabel: "$1,240.99",
          statusLabel: "Ready",
          tone: "good",
        },
        {
          id: "store-long",
          brand: "Closed Loop Store Card With Extra Long Merchant Name",
          last4: "7788",
          type: "STORE",
          balanceLabel: "$42.16",
          statusLabel: "Store card",
          tone: "neutral",
        },
      ],
    },
    onAction: noop,
    onRefresh: noop,
  },
};
