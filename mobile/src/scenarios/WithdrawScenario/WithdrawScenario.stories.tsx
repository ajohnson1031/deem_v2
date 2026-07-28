import type { Meta, StoryObj } from "@storybook/react";

import type { BankAccountDto } from "@/src/lib/contracts";
import { createWithdrawModel } from "@/src/screens/withdraw";

import { WithdrawScenario } from "./WithdrawScenario";

const noop = () => undefined;

const balance = {
  wallet: {
    id: "wallet-1",
    xrp: 145.28,
    xrpDrops: "145280000",
  },
};

const oneBankAccount: BankAccountDto[] = [
  {
    id: "bank-1",
    provider: "Chase",
    displayLabel: "Chase •••• 4321",
    masked: "•••• 4321",
    isPrimary: true,
  },
];

const twoBankAccounts: BankAccountDto[] = [
  ...oneBankAccount,
  {
    id: "bank-2",
    provider: "Wells Fargo",
    displayLabel: "Wells Fargo •••• 9876",
    masked: "•••• 9876",
    isPrimary: false,
  },
];

const meta = {
  title: "Scenarios/Withdraw",
  component: WithdrawScenario,
} satisfies Meta<typeof WithdrawScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "72.64",
      selectedShortcut: "50",
      bankAccounts: oneBankAccount,
      loading: false,
      error: null,
    }),
    bankAccounts: oneBankAccount,
    onChangeAmount: noop,
    onSelectShortcut: noop,
    onSelectBankAccount: noop,
    onReview: noop,
    onBack: noop,
  },
};

export const MultipleBankAccounts: Story = {
  args: {
    model: createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "145.28",
      selectedShortcut: "max",
      bankAccounts: twoBankAccounts,
      loading: false,
      error: null,
    }),
    bankAccounts: twoBankAccounts,
    onChangeAmount: noop,
    onSelectShortcut: noop,
    onSelectBankAccount: noop,
    onReview: noop,
    onBack: noop,
  },
};

export const EmptyAmount: Story = {
  args: {
    model: createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "",
      selectedShortcut: null,
      bankAccounts: oneBankAccount,
      loading: false,
      error: null,
    }),
    bankAccounts: oneBankAccount,
    onChangeAmount: noop,
    onSelectShortcut: noop,
    onSelectBankAccount: noop,
    onReview: noop,
    onBack: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "72.64",
      selectedShortcut: "50",
      bankAccounts: oneBankAccount,
      loading: true,
      error: null,
    }),
    bankAccounts: oneBankAccount,
    onChangeAmount: noop,
    onSelectShortcut: noop,
    onSelectBankAccount: noop,
    onReview: noop,
    onBack: noop,
  },
};

export const Error: Story = {
  args: {
    model: createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "72.64",
      selectedShortcut: "50",
      bankAccounts: oneBankAccount,
      loading: false,
      error: "Unable to prepare withdrawal review.",
    }),
    bankAccounts: oneBankAccount,
    onChangeAmount: noop,
    onSelectShortcut: noop,
    onSelectBankAccount: noop,
    onReview: noop,
    onBack: noop,
  },
};

export const NoBankAccount: Story = {
  args: {
    model: createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "72.64",
      selectedShortcut: "50",
      bankAccounts: [],
      loading: false,
      error: null,
    }),
    bankAccounts: [],
    onChangeAmount: noop,
    onSelectShortcut: noop,
    onSelectBankAccount: noop,
    onReview: noop,
    onBack: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createWithdrawModel({
      balance: {
        wallet: {
          id: "wallet-visual-qa",
          xrp: 17941.569969,
          xrpDrops: "17941569969",
        },
      },
      rate: 1.5,
      xrpAmount: "17941.569969",
      selectedShortcut: "max",
      bankAccounts: twoBankAccounts,
      loading: false,
      error:
        "This intentionally long withdrawal error validates wrapping behavior across the SSOT withdrawal screen.",
    }),
    bankAccounts: twoBankAccounts,
    onChangeAmount: noop,
    onSelectShortcut: noop,
    onSelectBankAccount: noop,
    onReview: noop,
    onBack: noop,
  },
};
