import type { Meta, StoryObj } from "@storybook/react";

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
      amountUsd: "50.00",
      selectedShortcut: "50",
      loading: false,
      error: null,
    }),
    onChangeAmount: noop,
    onSelectShortcut: noop,
    onReview: noop,
    onBack: noop,
  },
};

export const EmptyAmount: Story = {
  args: {
    model: createWithdrawModel({
      balance,
      amountUsd: "",
      selectedShortcut: null,
      loading: false,
      error: null,
    }),
    onChangeAmount: noop,
    onSelectShortcut: noop,
    onReview: noop,
    onBack: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createWithdrawModel({
      balance,
      amountUsd: "50.00",
      selectedShortcut: "50",
      loading: true,
      error: null,
    }),
    onChangeAmount: noop,
    onSelectShortcut: noop,
    onReview: noop,
    onBack: noop,
  },
};

export const Error: Story = {
  args: {
    model: createWithdrawModel({
      balance,
      amountUsd: "50.00",
      selectedShortcut: "50",
      loading: false,
      error: "Unable to prepare withdrawal review.",
    }),
    onChangeAmount: noop,
    onSelectShortcut: noop,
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
      amountUsd: "9999.99",
      selectedShortcut: "max",
      loading: false,
      error:
        "This intentionally long withdrawal error validates wrapping behavior across the SSOT withdrawal screen.",
    }),
    onChangeAmount: noop,
    onSelectShortcut: noop,
    onReview: noop,
    onBack: noop,
  },
};
