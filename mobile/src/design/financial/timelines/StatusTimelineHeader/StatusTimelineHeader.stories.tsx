import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../../layouts";
import { StatusTimelineHeader } from "./StatusTimelineHeader";

const meta = {
  title: "Financial/Timelines/StatusTimelineHeader",
  component: StatusTimelineHeader,
} satisfies Meta<typeof StatusTimelineHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    status: "Processing",
  },
  render: () => (
    <Stack gap="lg">
      <StatusTimelineHeader
        status="Pending"
        subtitle="Waiting for confirmation"
        tone="pending"
        progress={0.1}
        eta="Not started"
      />

      <StatusTimelineHeader
        status="Processing"
        subtitle="Waiting for payout provider"
        tone="processing"
        progress={0.72}
        eta="Estimated 1 minute remaining"
      />

      <StatusTimelineHeader
        status="Completed"
        subtitle="Conversion completed successfully"
        tone="success"
        progress={1}
        eta="Completed today"
      />

      <StatusTimelineHeader
        status="Failed"
        subtitle="Provider returned an error"
        tone="error"
        progress={1}
        eta="Review required"
      />

      <StatusTimelineHeader
        status="Paused"
        subtitle="Waiting for bank verification"
        tone="warning"
        progress={0.45}
        eta="Action required"
      />
    </Stack>
  ),
};

export const States: Story = {
  args: {
    status: "Processing",
  },
  render: () => (
    <Stack gap="lg">
      <StatusTimelineHeader status="No Progress" subtitle="No progress value supplied yet" />

      <StatusTimelineHeader
        status="Ten Percent"
        subtitle="Just started"
        tone="processing"
        progress={0.1}
      />

      <StatusTimelineHeader
        status="Halfway"
        subtitle="Provider call completed"
        tone="processing"
        progress={0.5}
      />

      <StatusTimelineHeader
        status="Almost Done"
        subtitle="Final ledger write pending"
        tone="processing"
        progress={0.9}
      />

      <StatusTimelineHeader
        status="No ETA"
        subtitle="ETA unavailable"
        tone="pending"
        progress={0.25}
      />
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    status: "Processing",
  },
  render: () => (
    <Stack gap="lg">
      <StatusTimelineHeader
        status="Waiting for third-party payout processor acknowledgement and reconciliation"
        subtitle="This very long subtitle should wrap gracefully while preserving icon, badge, progress, and ETA layout."
        tone="processing"
        progress={0.67}
        eta="Estimated completion depends on provider acknowledgement, bank availability, and ledger reconciliation."
      />

      <StatusTimelineHeader
        status="Provider Failure"
        subtitle="The payout provider returned a long diagnostic message that should be displayed without layout breakage."
        tone="error"
        progress={1}
        eta="Manual review required by operations."
      />
    </Stack>
  ),
};
