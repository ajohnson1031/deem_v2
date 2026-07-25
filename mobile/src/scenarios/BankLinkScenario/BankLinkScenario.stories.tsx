import type { Meta, StoryObj } from "@storybook/react";

import { createBankLinkModel } from "@/src/screens/bankLink";

import { BankLinkScenario } from "./BankLinkScenario";

const noop = () => undefined;
const noopWithArg = (_arg: string) => undefined;

const meta = {
  title: "Scenarios/Bank Link",
  component: BankLinkScenario,
} satisfies Meta<typeof BankLinkScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: null,
      returnToQuote: null,
      linkToken: "mock-link-token-123",
      step: "consent",
      loadingStart: false,
      loadingComplete: false,
    }),
    onContinue: noop,
    onSelectInstitution: noopWithArg,
    onGoToWallet: noop,
    onCancel: noop,
  },
};

export const ReturnToQuote: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: null,
      returnToQuote: "1",
      linkToken: "quote-link-token-123",
      step: "consent",
      loadingStart: false,
      loadingComplete: false,
    }),
    onContinue: noop,
    onSelectInstitution: noopWithArg,
    onGoToWallet: noop,
    onCancel: noop,
  },
};

export const ConversionPaused: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: "conversion-123",
      returnToQuote: null,
      linkToken: "conversion-link-token-123",
      step: "consent",
      loadingStart: false,
      loadingComplete: false,
    }),
    onContinue: noop,
    onSelectInstitution: noopWithArg,
    onGoToWallet: noop,
    onCancel: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: null,
      returnToQuote: null,
      linkToken: null,
      step: "consent",
      loadingStart: true,
      loadingComplete: false,
    }),
    onContinue: noop,
    onSelectInstitution: noopWithArg,
    onGoToWallet: noop,
    onCancel: noop,
  },
};

export const SelectInstitution: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: null,
      returnToQuote: null,
      linkToken: "conversion-link-token-123",
      step: "select",
      loadingStart: false,
      loadingComplete: false,
    }),
    onContinue: noop,
    onSelectInstitution: noopWithArg,
    onGoToWallet: noop,
    onCancel: noop,
  },
};

export const Linking: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: "conversion-123",
      returnToQuote: null,
      linkToken: "conversion-link-token-123",
      step: "select",
      loadingStart: false,
      loadingComplete: true,
    }),
    onContinue: noop,
    onSelectInstitution: noopWithArg,
    onGoToWallet: noop,
    onCancel: noop,
  },
};

export const Completed: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: null,
      returnToQuote: "1",
      linkToken: "quote-link-token-123",
      step: "success",
      loadingStart: false,
      loadingComplete: false,
      linkedAccount: {
        provider: "Chase",
        masked: "•••• 4321",
        isPrimary: true,
      },
    }),
    onContinue: noop,
    onSelectInstitution: noopWithArg,
    onGoToWallet: noop,
    onCancel: noop,
  },
};

export const Error: Story = {
  args: {
    model: {
      ...createBankLinkModel({
        conversionId: null,
        returnToQuote: null,
        linkToken: null,
        step: "consent",
        loadingStart: false,
        loadingComplete: false,
      }),
      subtitle: "Unable to request a bank-link token. Please try again.",
      banners: [
        {
          title: "Link start failed",
          message: "The bank-link provider did not return a token.",
          tone: "error",
        },
      ],
    },
    onContinue: noop,
    onSelectInstitution: noopWithArg,
    onGoToWallet: noop,
    onCancel: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createBankLinkModel({
      conversionId: "conversion-with-a-very-long-identifier-for-layout-validation-1234567890",
      returnToQuote: null,
      linkToken: "mock-provider-link-token-with-a-long-value-for-wrapping-validation-1234567890",
      step: "consent",
      loadingStart: false,
      loadingComplete: false,
    }),
    onContinue: noop,
    onSelectInstitution: noopWithArg,
    onGoToWallet: noop,
    onCancel: noop,
  },
};
