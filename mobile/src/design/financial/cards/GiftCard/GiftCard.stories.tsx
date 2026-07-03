import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../../layouts";
import { Button } from "../../../primitives";
import { GiftCard } from "./GiftCard";

const meta = {
  title: "Financial/Cards/GiftCard",
  component: GiftCard,
} satisfies Meta<typeof GiftCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    brand: "Visa Gift Card",
  },
  render: () => (
    <Stack gap="lg">
      <GiftCard brand="Visa Gift Card" last4="1234" balanceLabel="$82.50" network="visa" />

      <GiftCard
        brand="Mastercard Gift Card"
        last4="5678"
        balanceLabel="$41.00"
        network="mastercard"
      />

      <GiftCard brand="Amazon" balanceLabel="$25.00" network="store" />
    </Stack>
  ),
};

export const States: Story = {
  args: {
    brand: "Visa Gift Card",
  },
  render: () => (
    <Stack gap="lg">
      <GiftCard
        brand="Visa Gift Card"
        last4="1234"
        balanceLabel="$82.50"
        network="visa"
        statusLabel="Ready"
      />

      <GiftCard
        brand="Long Merchant Name Gift Card That Should Wrap"
        last4="9999"
        balanceLabel="$128.42"
        network="store"
        statusLabel="Verified"
      />

      <GiftCard
        brand="Unknown balance"
        last4="0000"
        network="unknown"
        statusLabel="Needs refresh"
      />
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    brand: "Visa Gift Card",
  },
  render: () => (
    <Stack gap="lg">
      <GiftCard
        brand="Visa Gift Card"
        last4="1234"
        balanceLabel="$82.50"
        network="visa"
        statusLabel="Ready"
        action={<Button size="md">Convert</Button>}
      />

      <GiftCard
        brand="Store Card"
        balanceLabel="$18.25"
        network="store"
        statusLabel="Manual entry"
        action={
          <Button variant="secondary" size="md">
            Details
          </Button>
        }
      />

      <GiftCard
        brand="Balance unavailable"
        last4="0000"
        network="unknown"
        statusLabel="Retry"
        action={
          <Button variant="ghost" size="md">
            Refresh
          </Button>
        }
      />
    </Stack>
  ),
};
