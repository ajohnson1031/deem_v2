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
    onAddCard: noop,
    onOpenActivity: noop,
  },
};

export const WithRegisteredCardCount: Story = {
  args: {
    model: createCardsModel({
      registeredCardCount: 2,
    }),
    onAddCard: noop,
    onOpenActivity: noop,
  },
};

export const Empty: Story = {
  args: {
    model: createCardsModel({
      registeredCardCount: 0,
    }),
    onAddCard: noop,
    onOpenActivity: noop,
  },
};

const errorBaseModel = createCardsModel();

export const Error: Story = {
  args: {
    model: {
      ...errorBaseModel,
      hero: {
        ...errorBaseModel.hero,
        title: "Unable to load cards",
        description:
          "Saved card inventory could not be loaded. You can still add a new card or check activity.",
      },
      status: {
        label: "Saved card inventory",
        value: "Unavailable",
        description: "Card inventory is temporarily unavailable.",
      },
    },
    onAddCard: noop,
    onOpenActivity: noop,
  },
};

const visualQaBaseModel = createCardsModel({
  registeredCardCount: 12,
});

export const VisualQA: Story = {
  args: {
    model: {
      ...visualQaBaseModel,
      hero: {
        ...visualQaBaseModel.hero,
        description:
          "This intentionally long description validates wrapping behavior for card inventory, registration, balance checks, and conversion entry points inside the Cards scenario.",
      },
      status: {
        label: "Saved card inventory and provider sync status",
        value: "Coming soon after backend inventory endpoint",
        description:
          "The current API supports card registration and balance checks, while a saved-card list endpoint remains a future backend contract.",
      },
    },
    onAddCard: noop,
    onOpenActivity: noop,
  },
};
