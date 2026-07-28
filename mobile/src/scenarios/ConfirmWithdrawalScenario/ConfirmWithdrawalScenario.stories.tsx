import type { Meta, StoryObj } from "@storybook/react";

import type { BankAccountDto } from "@/src/lib/contracts";
import { createConfirmWithdrawalModel } from "@/src/screens/confirmWithdrawal";

import { ConfirmWithdrawalScenario } from "./ConfirmWithdrawalScenario";

const noop = () => undefined;

const bankAccount: BankAccountDto = {
  id: "bank-1",
  provider: "Chase",
  displayLabel: "Chase •••• 4321",
  masked: "•••• 4321",
  isPrimary: true,
};

const meta = {
  title: "Scenarios/Confirm Withdrawal",
  component: ConfirmWithdrawalScenario,
} satisfies Meta<typeof ConfirmWithdrawalScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createConfirmWithdrawalModel({
      xrpAmount: 145.28,
      rate: 1.5,
      bankAccount,
      loading: false,
      error: null,
    }),
    onConfirm: noop,
    onBack: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createConfirmWithdrawalModel({
      xrpAmount: 145.28,
      rate: 1.5,
      bankAccount,
      loading: true,
      error: null,
    }),
    onConfirm: noop,
    onBack: noop,
  },
};

export const Error: Story = {
  args: {
    model: createConfirmWithdrawalModel({
      xrpAmount: 145.28,
      rate: 1.5,
      bankAccount,
      loading: false,
      error: "Unable to submit withdrawal.",
    }),
    onConfirm: noop,
    onBack: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createConfirmWithdrawalModel({
      xrpAmount: 17941.569969,
      rate: 1.5,
      bankAccount: {
        id: "bank-long",
        provider: "A Very Long Credit Union Name",
        displayLabel: "A Very Long Credit Union Name •••• 9876",
        masked: "•••• 9876",
        isPrimary: false,
      },
      loading: false,
      error: null,
    }),
    onConfirm: noop,
    onBack: noop,
  },
};
