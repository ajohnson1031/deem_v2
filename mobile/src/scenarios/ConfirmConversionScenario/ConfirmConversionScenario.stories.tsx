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
      brand: "Visa",
      last4: "1234",
      amountCents: 7500,
      xrpAmount: "117.83",
      rateLabel: "1 XRP = $0.6667",
      feeLabel: "$3.75",
      loading: false,
      error: null,
    }),
    onConfirm: noop,
    onBack: noop,
  },
};

export const GenericCard: Story = {
  args: {
    model: createConfirmConversionModel({
      quoteId: "quote-generic",
      amountCents: 2500,
      xrpAmount: "34.52",
      rateLabel: "1 XRP = $0.6667",
      feeLabel: "$1.99",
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
      brand: "Amazon",
      last4: "7777",
      amountCents: 7500,
      xrpAmount: "117.83",
      rateLabel: "1 XRP = $0.6667",
      feeLabel: "$3.75",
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
      brand: "Target",
      last4: "9012",
      amountCents: 7500,
      xrpAmount: "117.83",
      rateLabel: "1 XRP = $0.6667",
      feeLabel: "$3.75",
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
      brand: "Best Buy",
      last4: "3456",
      amountCents: 250000,
      xrpAmount: "950.570342",
      rateLabel: "1 XRP = $0.6667",
      feeLabel: "$8.99",
      loading: false,
      error:
        "This intentionally long confirmation error validates wrapping behavior across the SSOT confirmation screen.",
    }),
    onConfirm: noop,
    onBack: noop,
  },
};
