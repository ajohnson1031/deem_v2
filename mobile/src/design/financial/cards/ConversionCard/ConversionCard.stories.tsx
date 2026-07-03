import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../../layouts";
import { Button } from "../../../primitives";
import { ConversionCard } from "./ConversionCard";

const meta = {
  title: "Financial/Cards/ConversionCard",
  component: ConversionCard,
} satisfies Meta<typeof ConversionCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    title: "Visa Gift Card",
    statusLabel: "Completed",
  },
  render: () => (
    <Stack gap="lg">
      <ConversionCard
        title="Visa Gift Card"
        subtitle="$75.00 converted to XRP"
        amountLabel="102.4 XRP"
        statusLabel="Completed"
        tone="success"
      />

      <ConversionCard
        title="Amazon eGift"
        subtitle="Waiting for payout provider"
        amountLabel="41.2 XRP"
        statusLabel="Processing"
        tone="processing"
      />

      <ConversionCard
        title="Target Gift Card"
        subtitle="Bank verification required"
        statusLabel="Paused"
        tone="warning"
      />

      <ConversionCard
        title="Payout failed"
        subtitle="Provider returned an error"
        statusLabel="Failed"
        tone="error"
      />
    </Stack>
  ),
};

export const States: Story = {
  args: {
    title: "Visa Gift Card",
    statusLabel: "Completed",
  },
  render: () => (
    <Stack gap="lg">
      <ConversionCard
        title="Long conversion title that should wrap without breaking"
        subtitle="Long subtitle describing conversion metadata, provider state, and reconciliation notes."
        amountLabel="$128.42 → 181.22 XRP"
        statusLabel="Processing"
        tone="processing"
        timestampLabel="Updated 8 seconds ago"
      />

      <ConversionCard
        title="No amount yet"
        subtitle="Quote pending"
        statusLabel="Pending"
        tone="pending"
      />

      <ConversionCard
        title="Completed conversion"
        amountLabel="102.4 XRP"
        statusLabel="Completed"
        tone="success"
        timestampLabel="Today at 9:41 AM"
      />
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    title: "Visa Gift Card",
    statusLabel: "Completed",
  },
  render: () => (
    <Stack gap="lg">
      <ConversionCard
        title="Visa Gift Card"
        subtitle="$75.00 converted to XRP"
        amountLabel="102.4 XRP"
        statusLabel="Completed"
        tone="success"
        timestampLabel="Today"
        action={
          <Button variant="secondary" size="md">
            Receipt
          </Button>
        }
      />

      <ConversionCard
        title="Processing conversion"
        subtitle="Waiting for payout provider"
        amountLabel="41.2 XRP"
        statusLabel="Processing"
        tone="processing"
        action={
          <Button variant="ghost" size="md">
            View
          </Button>
        }
      />

      <ConversionCard
        title="Failed conversion"
        subtitle="Provider returned an error"
        statusLabel="Failed"
        tone="error"
        action={
          <Button variant="danger" size="md">
            Review
          </Button>
        }
      />
    </Stack>
  ),
};
