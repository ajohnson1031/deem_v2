import type { Meta, StoryObj } from "@storybook/react";

import { Surface, Text } from "@/src/design";
import { createQuoteConfirmModel } from "@/src/screens/quoteConfirm";

import { QuoteConfirmScenario } from "./QuoteConfirmScenario";

const noop = () => undefined;

const quote = {
  quote: {
    id: "quote-123",
    xrpAmount: "117.83",
    feeCents: 199,
    netCents: 2301,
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
      amountUsd: "25.00",
      amountCents: 2500,
      quote: quote as any,
      banks: [{ id: "bank-1", displayLabel: "Chase Checking", masked: "4321" }],
      selectedBankId: "bank-1",
      banksLoading: false,
      loadingQuote: false,
      loadingConvert: false,
      showBankLinkedBanner: false,
    }),
    quoteSummary: (
      <Surface variant="secondary" padding="lg" radius="xl" border="default">
        <Text color="secondary">Quote summary fixture</Text>
      </Surface>
    ),
    onChangeAmount: noop,
    onGetQuote: noop,
    onConfirm: noop,
    onBack: noop,
    onLinkBank: noop,
    onSelectBank: noop,
    onContinueWithoutBank: noop,
  },
};

export const Empty: Story = {
  args: {
    model: createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      amountUsd: "25.00",
      amountCents: 2500,
      quote: null,
      banks: [],
      selectedBankId: null,
      banksLoading: false,
      loadingQuote: false,
      loadingConvert: false,
      showBankLinkedBanner: false,
    }),
    quoteSummary: null,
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
      giftCardId: "gift-card-123",
      amountUsd: "25.00",
      amountCents: 2500,
      quote: null,
      banks: [],
      selectedBankId: null,
      banksLoading: true,
      loadingQuote: true,
      loadingConvert: false,
      showBankLinkedBanner: false,
    }),
    quoteSummary: null,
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
      giftCardId: "gift-card-123",
      amountUsd: "5.00",
      amountCents: 500,
      quote: null,
      quoteError: {
        title: "Amount too low",
        message: "Gift card conversions must meet the minimum quote amount.",
      },
      banks: [],
      selectedBankId: null,
      banksLoading: false,
      loadingQuote: false,
      loadingConvert: false,
      showBankLinkedBanner: false,
    }),
    quoteSummary: null,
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
      giftCardId: "gift-card-with-a-very-long-identifier-for-layout-validation-1234567890",
      amountUsd: "250.00",
      amountCents: 25000,
      quote: {
        quote: {
          id: "quote-long",
          xrpAmount: "1178.345678",
          feeCents: 399,
          netCents: 24601,
        },
      } as any,
      quoteError: {
        title: "Quote refresh warning",
        message:
          "This intentionally long message validates wrapping behavior for inline quote alerts during visual QA.",
      },
      banks: [
        {
          id: "bank-1",
          displayLabel: "Chase Checking With Extra Long Account Name",
          masked: "4321",
        },
      ],
      selectedBankId: "bank-1",
      banksLoading: false,
      loadingQuote: false,
      loadingConvert: true,
      showBankLinkedBanner: true,
    }),
    quoteSummary: (
      <Surface variant="secondary" padding="lg" radius="xl" border="default">
        <Text color="secondary">Long quote summary fixture for visual QA validation.</Text>
      </Surface>
    ),
    onChangeAmount: noop,
    onGetQuote: noop,
    onConfirm: noop,
    onBack: noop,
    onLinkBank: noop,
    onSelectBank: noop,
    onContinueWithoutBank: noop,
  },
};
