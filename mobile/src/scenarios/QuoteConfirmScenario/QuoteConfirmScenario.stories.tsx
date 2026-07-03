import type { Meta, StoryObj } from "@storybook/react";

import { FeeBreakdown, Stack, Surface, Text } from "@/src/design";
import { createQuoteConfirmModel } from "@/src/screens/quoteConfirm";

import { QuoteConfirmScenario } from "./QuoteConfirmScenario";

const noop = () => undefined;

const quote = {
  quote: {
    id: "quote-1",
    inputCents: 7500,
    outputXrp: 102.4,
  },
  ui: {
    subtitle: "$75.00 converts to approximately 102.4 XRP.",
    feeLabel: "$1.99",
    rateLabel: "1 USD ≈ 1.39 XRP",
    totalLabel: "102.4 XRP",
  },
};

const banks = [
  {
    id: "bank-1",
    displayLabel: "Chase Checking",
    masked: "4321",
  },
  {
    id: "bank-2",
    displayLabel: "Capital One Savings",
    masked: "6789",
  },
];

function QuoteSummaryFixture() {
  return (
    <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="md">
      <Text variant="title">Quote Summary</Text>

      <FeeBreakdown
        rows={[
          {
            label: "Gift card balance",
            value: "$75.00",
          },
          {
            label: "Estimated fees",
            value: "-$1.99",
            tone: "negative",
          },
          {
            label: "Estimated XRP",
            value: "102.4 XRP",
            tone: "positive",
          },
        ]}
      />
    </Surface>
  );
}

const baseModel = createQuoteConfirmModel({
  giftCardId: "gift-card-1",
  amountUsd: "75.00",
  amountCents: 7500,
  quote: null,
  quoteError: null,
  banks,
  selectedBankId: "bank-1",
  banksLoading: false,
  loadingQuote: false,
  loadingConvert: false,
  showBankLinkedBanner: false,
});

const meta = {
  title: "Scenarios/QuoteConfirm",
  component: QuoteConfirmScenario,
} satisfies Meta<typeof QuoteConfirmScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: baseModel,
    onChangeAmount: noop,
    onGetQuote: noop,
    onConfirm: noop,
    onBack: noop,
    onLinkBank: noop,
    onSelectBank: noop,
    onContinueWithoutBank: noop,
  },
};

export const QuoteReady: Story = {
  args: {
    model: createQuoteConfirmModel({
      giftCardId: "gift-card-1",
      amountUsd: "75.00",
      amountCents: 7500,
      quote,
      quoteError: null,
      banks,
      selectedBankId: "bank-1",
      banksLoading: false,
      loadingQuote: false,
      loadingConvert: false,
      showBankLinkedBanner: false,
    }),
    quoteSummary: <QuoteSummaryFixture />,
    onChangeAmount: noop,
    onGetQuote: noop,
    onConfirm: noop,
    onBack: noop,
    onLinkBank: noop,
    onSelectBank: noop,
    onContinueWithoutBank: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createQuoteConfirmModel({
      giftCardId: "gift-card-1",
      amountUsd: "75.00",
      amountCents: 7500,
      quote: null,
      quoteError: null,
      banks,
      selectedBankId: "bank-1",
      banksLoading: true,
      loadingQuote: false,
      loadingConvert: false,
      showBankLinkedBanner: false,
    }),
    onChangeAmount: noop,
    onGetQuote: noop,
    onConfirm: noop,
    onBack: noop,
    onLinkBank: noop,
    onSelectBank: noop,
    onContinueWithoutBank: noop,
  },
};

export const Error: Story = {
  args: {
    model: createQuoteConfirmModel({
      giftCardId: "gift-card-1",
      amountUsd: "5.00",
      amountCents: 500,
      quote: null,
      quoteError: {
        title: "Amount too low",
        message: "The minimum conversion amount is $10.00.",
      },
      banks,
      selectedBankId: "bank-1",
      banksLoading: false,
      loadingQuote: false,
      loadingConvert: false,
      showBankLinkedBanner: false,
    }),
    onChangeAmount: noop,
    onGetQuote: noop,
    onConfirm: noop,
    onBack: noop,
    onLinkBank: noop,
    onSelectBank: noop,
    onContinueWithoutBank: noop,
  },
};

export const NoBanks: Story = {
  args: {
    model: createQuoteConfirmModel({
      giftCardId: "gift-card-1",
      amountUsd: "75.00",
      amountCents: 7500,
      quote: null,
      quoteError: null,
      banks: [],
      selectedBankId: null,
      banksLoading: false,
      loadingQuote: false,
      loadingConvert: false,
      showBankLinkedBanner: false,
    }),
    onChangeAmount: noop,
    onGetQuote: noop,
    onConfirm: noop,
    onBack: noop,
    onLinkBank: noop,
    onSelectBank: noop,
    onContinueWithoutBank: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createQuoteConfirmModel({
      giftCardId: "gift-card-1",
      amountUsd: "999999.99",
      amountCents: 99999999,
      quote,
      quoteError: {
        title: "Extremely Long Quote Validation Message",
        message:
          "This intentionally long validation message verifies wrapping behavior for financial guidance, recovery copy, and constrained mobile layouts.",
      },
      banks: [
        {
          id: "bank-1",
          displayLabel: "Very Long Primary Checking Account Name From A Financial Institution",
          masked: "4321",
        },
        {
          id: "bank-2",
          displayLabel: "Secondary Savings Account With A Long Label",
          masked: "6789",
        },
      ],
      selectedBankId: "bank-1",
      banksLoading: false,
      loadingQuote: false,
      loadingConvert: false,
      showBankLinkedBanner: true,
    }),
    quoteSummary: <QuoteSummaryFixture />,
    onChangeAmount: noop,
    onGetQuote: noop,
    onConfirm: noop,
    onBack: noop,
    onLinkBank: noop,
    onSelectBank: noop,
    onContinueWithoutBank: noop,
  },
};
