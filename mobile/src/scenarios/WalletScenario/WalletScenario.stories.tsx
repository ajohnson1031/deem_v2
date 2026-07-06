import type { Meta, StoryObj } from "@storybook/react";

import { createWalletModel } from "@/src/screens/wallet";

import { WalletScenario } from "./WalletScenario";

const noop = () => undefined;

const meta = {
  title: "Scenarios/Wallet",
  component: WalletScenario,
} satisfies Meta<typeof WalletScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createWalletModel({
      balance: {
        wallet: {
          id: "wallet-123",
          xrp: "145.28",
        },
      },
      loading: false,
      refreshing: false,
      error: null,
    }),
    onAction: noop,
    onAddCard: noop,
  },
};

export const DropsBalance: Story = {
  args: {
    model: createWalletModel({
      balance: {
        wallet: {
          id: "wallet-drops",
          xrpDrops: 34515600,
        },
      },
      loading: false,
      refreshing: false,
      error: null,
    }),
    onAction: noop,
    onAddCard: noop,
  },
};

export const Empty: Story = {
  args: {
    model: createWalletModel({
      balance: null,
      loading: false,
      refreshing: false,
      error: null,
    }),
    onAction: noop,
    onAddCard: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createWalletModel({
      balance: null,
      loading: true,
      refreshing: false,
      error: null,
    }),
    onAction: noop,
    onAddCard: noop,
  },
};

export const Error: Story = {
  args: {
    model: createWalletModel({
      balance: null,
      loading: false,
      refreshing: false,
      error: "Unable to load wallet balance.",
    }),
    onAction: noop,
    onAddCard: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createWalletModel({
      balance: {
        wallet: {
          id: "wallet-with-a-very-long-identifier-for-layout-validation-1234567890",
          xrp: "17941.569969",
        },
      },
      loading: false,
      refreshing: true,
      error: "Background refresh had a transient issue, but cached wallet data is still visible.",
    }),
    onAction: noop,
    onAddCard: noop,
  },
};
