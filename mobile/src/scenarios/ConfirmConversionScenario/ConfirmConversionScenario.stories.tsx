import type { Meta, StoryObj } from "@storybook/react";

import { createConfirmConversionModel } from "@/src/screens/confirmConversion";

import { ConfirmConversionScenario } from "./ConfirmConversionScenario";

const noop = () => undefined;

const meta = {
  title: "Scenarios/Confirm Conversion",
  component: ConfirmConversionScenario,
} satisfies Meta<typeof ConfirmConversionScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createConfirmConversionModel({
      quoteId: "quote-123",
      giftCardId: "gift-card-123",
      amountCents: 7500,
      xrpAmount: "117.83",
      bankLabel: "Chase Checking",
      loading: false,
      error: null,
    }),
    onConfirm: noop,
    onBack: noop,
  },
};

export const WalletOnly: Story = {
  args: {
    model: createConfirmConversionModel({
      quoteId: "quote-wallet",
      giftCardId: "gift-card-wallet",
      amountCents: 2500,
      xrpAmount: "34.515",
      bankLabel: null,
      loading: false,
      error: null,
    }),
    onConfirm: noop,
    onBack: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createConfirmConversionModel({
      quoteId: "quote-loading",
      giftCardId: "gift-card-loading",
      amountCents: 7500,
      xrpAmount: "117.83",
      bankLabel: "Chase Checking",
      loading: true,
      error: null,
    }),
    onConfirm: noop,
    onBack: noop,
  },
};

export const Error: Story = {
  args: {
    model: createConfirmConversionModel({
      quoteId: "quote-error",
      giftCardId: "gift-card-error",
      amountCents: 7500,
      xrpAmount: "117.83",
      bankLabel: "Chase Checking",
      loading: false,
      error: "Unable to start conversion. Please review the quote and try again.",
    }),
    onConfirm: noop,
    onBack: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createConfirmConversionModel({
      quoteId: "quote-with-a-very-long-identifier-for-layout-validation-1234567890",
      giftCardId: "gift-card-with-a-very-long-identifier-for-layout-validation-1234567890",
      amountCents: 250000,
      xrpAmount: "950.570342",
      bankLabel: "Very Long Bank Name Checking Account •••• 4321",
      loading: false,
      error:
        "This intentionally long confirmation error validates wrapping behavior across the SSOT confirmation screen.",
    }),
    onConfirm: noop,
    onBack: noop,
  },
};
