import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "@/src/design";

import { QuoteScenario } from "./QuoteScenario";

const giftCard = {
  brand: "Visa Gift Card",
  last4: "1234",
  balanceLabel: "$100.00",
  network: "visa" as const,
  statusLabel: "Eligible",
};

const feeRows = [
  { label: "Gift Card Value", value: "$100.00" },
  { label: "Platform Fee", value: "-$2.00", tone: "negative" as const },
  { label: "Network Fee", value: "-$0.18", tone: "negative" as const },
];

const feeTotal = {
  label: "You'll Receive",
  value: "97.82 XRP",
  helperText: "Estimated before final provider settlement.",
};

const summaryItems = [
  {
    label: "Exchange Rate",
    value: "1 XRP = $1.00",
    helperText: "Demo rate for scenario validation.",
  },
  {
    label: "Quote Expires",
    value: "05:00",
  },
];

const noop = () => undefined;

const meta = {
  title: "Scenarios/Quote",
  component: QuoteScenario,
} satisfies Meta<typeof QuoteScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    giftCard,
    feeRows,
    feeTotal,
    summaryItems,
    onConfirm: noop,
    onCancel: noop,
  },
};

export const Loading: Story = {
  args: {
    status: "loading",
    giftCard,
    feeRows,
    feeTotal,
  },
};

export const Error: Story = {
  args: {
    status: "error",
    giftCard,
    feeRows,
    feeTotal,
    onRefreshQuote: noop,
    onCancel: noop,
  },
};

export const ExpiredQuote: Story = {
  args: {
    status: "expired",
    giftCard,
    feeRows,
    feeTotal,
    onRefreshQuote: noop,
    onCancel: noop,
  },
};

export const KycRequired: Story = {
  args: {
    status: "kycRequired",
    giftCard: {
      ...giftCard,
      balanceLabel: "$250.00",
    },
    feeRows: [
      { label: "Gift Card Value", value: "$250.00" },
      { label: "Platform Fee", value: "-$4.32", tone: "negative" },
      { label: "Network Fee", value: "-$0.38", tone: "negative" },
    ],
    feeTotal: {
      label: "You'll Receive",
      value: "245.30 XRP",
      helperText: "Identity verification is required before continuing.",
    },
    summaryItems,
    onStartKyc: noop,
    onCancel: noop,
  },
};

export const ZeroValue: Story = {
  args: {
    giftCard: {
      ...giftCard,
      balanceLabel: "$0.00",
      statusLabel: "Balance unavailable",
    },
    feeRows: [
      { label: "Gift Card Value", value: "$0.00", tone: "muted" },
      { label: "Platform Fee", value: "$0.00", tone: "muted" },
      { label: "Network Fee", value: "$0.00", tone: "muted" },
    ],
    feeTotal: {
      label: "You'll Receive",
      value: "0 XRP",
      helperText: "A positive balance is required to continue.",
    },
    summaryItems: [
      {
        label: "Reason",
        value: "No available balance",
      },
    ],
    confirmLabel: "Check Balance Again",
    onConfirm: noop,
    onCancel: noop,
  },
};

export const LargeValue: Story = {
  args: {
    giftCard: {
      ...giftCard,
      brand: "Corporate Prepaid Mastercard",
      last4: "9876",
      balanceLabel: "$18,294.91",
      network: "mastercard",
    },
    feeRows: [
      { label: "Gift Card Value", value: "$18,294.91" },
      { label: "Platform Fee", value: "-$365.90", tone: "negative" },
      { label: "Network Fee", value: "-$12.44", tone: "negative" },
      { label: "Promotional Credit", value: "+$25.00", tone: "positive" },
    ],
    feeTotal: {
      label: "You'll Receive",
      value: "17,941.57 XRP",
      helperText: "Large-value conversions may require additional provider review.",
    },
    summaryItems: [
      {
        label: "Estimated Settlement",
        value: "1-3 business days",
      },
      {
        label: "Compliance Status",
        value: "Review required",
      },
    ],
    onConfirm: noop,
    onCancel: noop,
  },
};

export const VisualQA: Story = {
  args: {
    giftCard,
    feeRows,
    feeTotal,
  },
  render: () => (
    <Stack gap="lg">
      <QuoteScenario
        giftCard={{
          brand: "Very Long Retail Partner Promotional Prepaid Gift Card",
          last4: "4444",
          balanceLabel: "$18,294.91",
          network: "store",
        }}
        feeRows={[
          {
            label: "Original Stored Value From Gift Card Provider",
            value: "$18,294.91",
          },
          {
            label: "Third Party Payment Processor Convenience Fee",
            value: "-$365.90",
            tone: "negative",
            helperText:
              "This intentionally long helper text should wrap naturally without breaking the quote layout.",
          },
          {
            label: "Tiny XRP Network Fee",
            value: "-$0.00004",
            tone: "negative",
          },
          {
            label: "Promotional Credit Applied From Prior Failed Conversion",
            value: "+$25.00",
            tone: "positive",
          },
        ]}
        feeTotal={{
          label: "Total Estimated User Receives After All Adjustments",
          value: "17,954.00996 XRP",
          helperText:
            "Long total helper text validates wrapping, spacing, and visual hierarchy under stress.",
        }}
        summaryItems={[
          {
            label: "Long Exchange Rate Label For Visual QA",
            value: "1 XRP = $1.019384",
            helperText:
              "Scenario stories should intentionally stress-test financial labels and values.",
          },
          {
            label: "Quote Expiration Window",
            value: "04:59",
          },
        ]}
        confirmLabel="Confirm this high-value gift card conversion"
        onConfirm={noop}
        onCancel={noop}
      />

      <QuoteScenario
        status="expired"
        giftCard={giftCard}
        feeRows={feeRows}
        feeTotal={feeTotal}
        expiredTitle="Quote expired after provider rate reconciliation window elapsed"
        expiredDescription="This intentionally long expired-quote message should stay calm, readable, and actionable without overwhelming the user."
        onRefreshQuote={noop}
        onCancel={noop}
      />
    </Stack>
  ),
};
