import type { Meta, StoryObj } from "@storybook/react";

import { createQuoteConfirmModel } from "@/src/screens/quoteConfirm";

import { QuoteConfirmScenario } from "./QuoteConfirmScenario";

const noop = () => undefined;

const quote = {
  quote: {
    id: "quote-123",
    inputCents: 2500,
    outputXrp: 33.98,
  },
  ui: {
    feeLabel: "$1.99",
    rateLabel: "1 USD = 1.5 XRP",
  },
};

const meta = {
  title: "Scenarios/Quote Confirm",
  component: QuoteConfirmScenario,
} satisfies Meta<typeof QuoteConfirmScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      brand: "Visa",
      last4: "1234",
      amountUsd: "25.00",
      amountCents: 2500,
      maxAmountCents: 8250,
      quote: quote as any,
      quoteError: null,
      loadingQuote: false,
    }),
    onChangeAmount: noop,
    onConfirm: noop,
    onBack: noop,
  },
};

export const Empty: Story = {
  args: {
    model: createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      brand: "Amazon",
      last4: "5678",
      amountUsd: "25.00",
      amountCents: 2500,
      maxAmountCents: 4100,
      quote: null,
      quoteError: null,
      loadingQuote: false,
    }),
    onChangeAmount: noop,
    onConfirm: noop,
    onBack: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      brand: "Target",
      last4: "9012",
      amountUsd: "25.00",
      amountCents: 2500,
      maxAmountCents: 2500,
      quote: null,
      quoteError: null,
      loadingQuote: true,
    }),
    onChangeAmount: noop,
    onConfirm: noop,
    onBack: noop,
  },
};

export const Error: Story = {
  args: {
    model: createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      brand: "Visa",
      last4: "1234",
      amountUsd: "5.00",
      amountCents: 500,
      maxAmountCents: 8250,
      quote: null,
      quoteError: {
        title: "Amount too low",
        message: "Gift card conversions must meet the minimum quote amount.",
      },
      loadingQuote: false,
    }),
    onChangeAmount: noop,
    onConfirm: noop,
    onBack: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createQuoteConfirmModel({
      giftCardId: "gift-card-with-a-very-long-identifier-for-layout-validation-1234567890",
      brand: "Best Buy",
      last4: "3456",
      amountUsd: "250.00",
      amountCents: 25000,
      maxAmountCents: 25000,
      quote: {
        quote: {
          id: "quote-long",
          inputCents: 25000,
          outputXrp: 1178.345678,
        },
        ui: {
          feeLabel: "$3.99",
          rateLabel: "1 USD = 1.5 XRP",
        },
      } as any,
      quoteError: {
        title: "Quote refresh warning",
        message:
          "This intentionally long message validates wrapping behavior for inline quote alerts during visual QA.",
      },
      loadingQuote: false,
    }),
    onChangeAmount: noop,
    onConfirm: noop,
    onBack: noop,
  },
};
