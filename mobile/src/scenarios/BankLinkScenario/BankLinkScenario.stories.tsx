import type { Meta, StoryObj } from "@storybook/react";

import { createBankLinkModel } from "@/src/screens/bankLink";

import { BankLinkScenario } from "./BankLinkScenario";

const noop = () => undefined;

const meta = {
  title: "Scenarios/BankLink",
  component: BankLinkScenario,
} satisfies Meta<typeof BankLinkScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: null,
      returnToQuote: null,
      linkToken: "link_mock_123456789",
      loadingStart: false,
      loadingComplete: false,
      completed: false,
    }),
    onComplete: noop,
    onCancel: noop,
  },
};

export const ReturningToQuote: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: null,
      returnToQuote: "1",
      linkToken: "link_quote_return_123456789",
      loadingStart: false,
      loadingComplete: false,
      completed: false,
    }),
    onComplete: noop,
    onCancel: noop,
  },
};

export const ResumePayout: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: "conversion-123",
      returnToQuote: null,
      linkToken: "link_resume_payout_123456789",
      loadingStart: false,
      loadingComplete: false,
      completed: false,
    }),
    onComplete: noop,
    onCancel: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: null,
      returnToQuote: null,
      linkToken: null,
      loadingStart: true,
      loadingComplete: false,
      completed: false,
    }),
    onComplete: noop,
    onCancel: noop,
  },
};

export const Completing: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: "conversion-123",
      returnToQuote: null,
      linkToken: "link_resume_payout_123456789",
      loadingStart: false,
      loadingComplete: true,
      completed: false,
    }),
    onComplete: noop,
    onCancel: noop,
  },
};

export const Completed: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: "conversion-123",
      returnToQuote: null,
      linkToken: "link_resume_payout_123456789",
      loadingStart: false,
      loadingComplete: false,
      completed: true,
    }),
    onComplete: noop,
    onCancel: noop,
  },
};

export const Error: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: null,
      returnToQuote: null,
      linkToken: null,
      loadingStart: false,
      loadingComplete: false,
      completed: false,
    }),
    onComplete: noop,
    onCancel: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: "conversion-with-a-very-long-id-for-layout-validation",
      returnToQuote: null,
      linkToken:
        "link_token_with_a_very_long_value_for_wrapping_and_mobile_layout_validation_1234567890",
      loadingStart: false,
      loadingComplete: false,
      completed: true,
    }),
    onComplete: noop,
    onCancel: noop,
  },
};
