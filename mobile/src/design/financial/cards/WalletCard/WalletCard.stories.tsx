import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../../layouts";
import { Button } from "../../../primitives";
import { WalletCard } from "./WalletCard";

const meta = {
  title: "Financial/Cards/WalletCard",
  component: WalletCard,
} satisfies Meta<typeof WalletCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    fiatValue: "$382.44",
    cryptoValue: "145.28 XRP",
  },
  render: () => (
    <Stack gap="lg">
      <WalletCard fiatValue="$382.44" cryptoValue="145.28 XRP" />

      <WalletCard
        title="Available balance"
        fiatValue="$1,482.91"
        cryptoValue="521.884 XRP"
        subtitle="Updated just now"
      />

      <WalletCard
        title="XRP Wallet"
        fiatValue="$0.00"
        cryptoValue="0 XRP"
        subtitle="Complete your first conversion"
      />
    </Stack>
  ),
};

export const States: Story = {
  args: {
    fiatValue: "$382.44",
    cryptoValue: "145.28 XRP",
  },
  render: () => (
    <Stack gap="lg">
      <WalletCard fiatValue="$382.44" cryptoValue="145.28 XRP" trendLabel="+$12.43 today" />

      <WalletCard fiatValue="$18,932.77" cryptoValue="6,891.440 XRP" trendLabel="+4.2% this week" />

      <WalletCard
        fiatValue="$382.44"
        cryptoValue="145.28 XRP"
        subtitle="Long metadata text should wrap gracefully without breaking the card layout."
      />
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    fiatValue: "$382.44",
    cryptoValue: "145.28 XRP",
  },
  render: () => (
    <Stack gap="lg">
      <WalletCard
        fiatValue="$382.44"
        cryptoValue="145.28 XRP"
        subtitle="Updated 8 seconds ago"
        trendLabel="+$12.43 today"
        action={
          <Button variant="secondary" size="md">
            Withdraw
          </Button>
        }
      />

      <WalletCard
        title="Zero balance"
        fiatValue="$0.00"
        cryptoValue="0 XRP"
        subtitle="No conversions yet"
        action={<Button size="md">Add Card</Button>}
      />

      <WalletCard
        title="Large balance"
        fiatValue="$128,394.88"
        cryptoValue="46,892.431 XRP"
        subtitle="Custodial wallet"
        trendLabel="+$2,431.22 this month"
      />
    </Stack>
  ),
};
