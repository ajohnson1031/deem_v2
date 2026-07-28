import type { Meta, StoryObj } from "@storybook/react";

import { createCardsModel } from "@/src/screens/cards";

import { CardsScenario } from "./CardsScenario";

const noop = () => undefined;

const SAMPLE_CARDS = [
  { id: "gc_visa", brand: "Visa", last4: "1234", balanceCents: 8250 },
  { id: "gc_amazon", brand: "Amazon", last4: "5678", balanceCents: 4100 },
  { id: "gc_target", brand: "Target", last4: "9012", balanceCents: 2500 },
  { id: "gc_bestbuy", brand: "Best Buy", last4: "3456", balanceCents: 0 },
];

const meta = {
  title: "Scenarios/Cards",
  component: CardsScenario,
} satisfies Meta<typeof CardsScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createCardsModel({ giftCards: SAMPLE_CARDS }),
    onAction: noop,
    onRefresh: noop,
  },
};

export const Empty: Story = {
  args: {
    model: createCardsModel({ giftCards: [] }),
    onAction: noop,
    onRefresh: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createCardsModel({ giftCards: SAMPLE_CARDS, loading: true }),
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
    model: createCardsModel({ giftCards: SAMPLE_CARDS, refreshing: true }),
    onAction: noop,
    onRefresh: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createCardsModel({ giftCards: SAMPLE_CARDS }),
    onAction: noop,
    onRefresh: noop,
  },
};
