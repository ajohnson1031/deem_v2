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

export const Empty: Story = {
  args: {
    model: {
      ...createCardsModel(),
      inventory: [],
      state: {
        ...createCardsModel().state,
        hasCards: false,
      },
    },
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

export const Refreshing: Story = {
  args: {
    model: createCardsModel({ refreshing: true }),
    onAction: noop,
    onRefresh: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createCardsModel(),
    onAction: noop,
    onRefresh: noop,
  },
};
