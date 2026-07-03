import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "@/src/design";
import { Button } from "../../primitives";
import { EmptyState } from "./EmptyState";

const meta = {
  title: "Patterns/States/EmptyState",
  component: EmptyState,
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    title: "No cards yet",
  },
  render: () => (
    <EmptyState
      icon="card"
      title="No cards yet"
      description="Add your first gift card to begin converting stored value into XRP."
      action={<Button>Add Card</Button>}
    />
  ),
};

export const States: Story = {
  args: {
    title: "No activity yet",
  },
  render: () => (
    <Stack gap="lg">
      <EmptyState
        icon="activity"
        title="No activity yet"
        description="Your completed conversions will appear here."
      />

      <EmptyState
        icon="wallet"
        title="No XRP yet"
        description="Complete your first conversion to fund your wallet."
        action={<Button>Add Card</Button>}
      />

      <EmptyState
        icon="receipt"
        title="No receipts"
        description="Receipts are created after a conversion is completed."
        action={<Button variant="secondary">View Activity</Button>}
      />
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    title: "No cards yet",
  },
  render: () => (
    <EmptyState
      icon="card"
      title="No registered prepaid gift cards are available for conversion yet"
      description="This intentionally long empty-state description should wrap gracefully while keeping the icon, title, copy, and actions visually centered and readable."
      action={<Button>Add your first eligible prepaid gift card</Button>}
      secondaryAction={<Button variant="ghost">Learn how conversion works</Button>}
    />
  ),
};
