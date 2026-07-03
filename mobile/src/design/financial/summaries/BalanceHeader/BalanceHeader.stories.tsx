import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../../layouts";
import { Button } from "../../../primitives";
import { BalanceHeader } from "./BalanceHeader";

const meta = {
  title: "Financial/Summaries/BalanceHeader",
  component: BalanceHeader,
} satisfies Meta<typeof BalanceHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    title: "Wallet",
    primaryValue: "$482.44",
  },
  render: () => (
    <Stack gap="lg">
      <BalanceHeader title="Wallet" primaryValue="$482.44" secondaryValue="145.22 XRP" />

      <BalanceHeader
        title="Available Balance"
        primaryValue="$0.00"
        secondaryValue="0 XRP"
        meta="Complete your first conversion"
      />

      <BalanceHeader
        title="Available to Withdraw"
        primaryValue="$12,842.18"
        secondaryValue="≈ 4,921 XRP"
        trend="+$1,204.42 this month"
      />
    </Stack>
  ),
};

export const States: Story = {
  args: {
    title: "Wallet",
    primaryValue: "$482.44",
  },
  render: () => (
    <Stack gap="lg">
      <BalanceHeader
        title="Wallet"
        primaryValue="$482.44"
        secondaryValue="145.22 XRP"
        trend="+$18.21 today"
        meta="Updated 8 seconds ago"
      />

      <BalanceHeader
        title="Large Balance"
        primaryValue="$1,482,942.91"
        secondaryValue="521,884.102 XRP"
        meta="Custodial wallet"
      />

      <BalanceHeader title="Tiny Balance" primaryValue="$0.01" secondaryValue="0.000004 XRP" />

      <BalanceHeader
        title="Action"
        primaryValue="$382.44"
        secondaryValue="145.28 XRP"
        action={<Button size="md">Withdraw</Button>}
      />
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    title: "Wallet",
    primaryValue: "$482.44",
  },
  render: () => (
    <Stack gap="lg">
      {["$0", "$0.01", "$14.82", "$14,829", "$1,482,842", "$18,294,284.91"].map((value) => (
        <BalanceHeader
          key={value}
          title="Balance QA"
          primaryValue={value}
          secondaryValue="123,456.789 XRP"
          meta="Very long metadata text should wrap without breaking the header layout."
          trend="+$12.43 today"
        />
      ))}
    </Stack>
  ),
};
