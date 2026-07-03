import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "@/src/design";
import { Button } from "../../primitives";
import { ErrorState } from "./ErrorState";

const meta = {
  title: "Patterns/States/ErrorState",
  component: ErrorState,
} satisfies Meta<typeof ErrorState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {},
  render: () => (
    <ErrorState
      title="Unable to load wallet"
      description="Check your connection and try again."
      action={<Button variant="secondary">Retry</Button>}
    />
  ),
};

export const States: Story = {
  args: {},
  render: () => (
    <Stack gap="lg">
      <ErrorState
        title="Unable to load cards"
        description="We couldn't retrieve your registered gift cards."
        action={<Button variant="secondary">Retry</Button>}
      />

      <ErrorState
        title="Quote expired"
        description="Rates may have changed. Request a new quote to continue."
        action={<Button>Get New Quote</Button>}
        secondaryAction={<Button variant="ghost">Cancel</Button>}
      />

      <ErrorState
        title="Conversion failed"
        description="The payout provider returned an error. Your card was not charged."
        action={<Button variant="danger">Review</Button>}
      />
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {},
  render: () => (
    <ErrorState
      title="Unable to reconcile conversion with third-party payout provider"
      description="This intentionally long error description should remain readable, actionable, and calm while explaining what happened and how the user can recover."
      action={<Button variant="secondary">Try reconciliation again</Button>}
      secondaryAction={<Button variant="ghost">Contact support</Button>}
    />
  ),
};
