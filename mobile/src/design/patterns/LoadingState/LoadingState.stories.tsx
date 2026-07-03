import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../layouts";
import { LoadingState } from "./LoadingState";

const meta = {
  title: "Patterns/States/LoadingState",
  component: LoadingState,
} satisfies Meta<typeof LoadingState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {},
  render: () => (
    <Stack gap="lg">
      <LoadingState />

      <LoadingState title="Loading wallet" description="Fetching your latest XRP balance." />

      <LoadingState
        title="Preparing quote"
        description="Checking fees, rates, and provider availability."
      />
    </Stack>
  ),
};

export const States: Story = {
  args: {},
  render: () => (
    <Stack gap="lg">
      <LoadingState title="Loading cards" />

      <LoadingState
        title="Processing conversion"
        description="This may take a moment while we confirm provider status."
      />
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {},
  render: () => (
    <LoadingState
      title="Waiting for third-party payout provider acknowledgement"
      description="This intentionally long loading-state description should wrap gracefully while keeping the spinner, title, and supporting copy visually balanced."
    />
  ),
};
