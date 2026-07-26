import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../../layouts";
import { HeroBalanceCard } from "./HeroBalanceCard";

const noop = () => undefined;

const meta = {
  title: "Financial/Summaries/HeroBalanceCard",
  component: HeroBalanceCard,
} satisfies Meta<typeof HeroBalanceCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    label: "Total Balance",
    primaryValue: "$382.44",
    tone: "up",
  },
  render: () => (
    <Stack gap="lg">
      <HeroBalanceCard
        label="Total Balance"
        primaryValue="$382.44"
        secondaryValue="145.28 XRP"
        tone="up"
        onPress={noop}
        accessibilityLabel="Open Wallet"
      />

      <HeroBalanceCard
        label="Total Balance"
        primaryValue="145.28"
        primaryUnitSuffix="XRP"
        secondaryValue="$382.44 USD"
        tone="up"
        minHeight={140}
        labelFontSize={14}
        primaryFontSize={34}
        secondaryFontSize={14}
      />
    </Stack>
  ),
};

export const States: Story = {
  args: {
    label: "Total Balance",
    primaryValue: "$382.44",
    tone: "up",
  },
  render: () => (
    <Stack gap="lg">
      <HeroBalanceCard
        label="Unfunded"
        primaryValue="$0.00"
        secondaryValue="0.00 XRP"
        tone="flat"
      />

      <HeroBalanceCard
        label="Trending up"
        primaryValue="$382.44"
        secondaryValue="145.28 XRP"
        tone="up"
      />

      <HeroBalanceCard
        label="Low balance"
        primaryValue="8.42"
        primaryUnitSuffix="XRP"
        secondaryValue="$22.15 USD"
        tone="down"
      />

      <HeroBalanceCard label="Loading" primaryValue="" tone="flat" loading />
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    label: "Total Balance",
    primaryValue: "$382.44",
    tone: "up",
  },
  render: () => (
    <Stack gap="lg">
      <HeroBalanceCard
        label="Very long balance label that could wrap"
        primaryValue="$18,294,284.91"
        secondaryValue="123,456.789012 XRP"
        tone="up"
        onPress={noop}
      />

      <HeroBalanceCard
        label="Total Balance"
        primaryValue="0.000004"
        primaryUnitSuffix="XRP"
        secondaryValue="$0.01 USD"
        tone="down"
        minHeight={140}
        labelFontSize={14}
        primaryFontSize={34}
        secondaryFontSize={14}
      />
    </Stack>
  ),
};
