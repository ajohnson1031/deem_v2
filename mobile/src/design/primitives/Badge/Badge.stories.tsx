import type { Meta, StoryObj } from "@storybook/react";

import { Inline, Stack } from "../../layouts";
import { Text } from "../Text";
import { Badge } from "./Badge";

const meta = {
  title: "Foundations/Status/Badge",
  component: Badge,
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    children: "Badge",
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Badge Variants</Text>

      <Inline gap="sm" wrap>
        <Badge tone="neutral">Neutral</Badge>
        <Badge tone="success">Success</Badge>
        <Badge tone="warning">Warning</Badge>
        <Badge tone="error">Error</Badge>
        <Badge tone="pending">Pending</Badge>
        <Badge tone="processing">Processing</Badge>
        <Badge tone="info">Info</Badge>
      </Inline>
    </Stack>
  ),
};

export const States: Story = {
  args: {
    children: "Badge",
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Badge States</Text>

      <Inline gap="sm" wrap>
        <Badge size="sm">Small</Badge>
        <Badge size="md">Medium</Badge>
        <Badge tone="success">Completed</Badge>
        <Badge tone="warning">Paused for bank verification</Badge>
        <Badge tone="error">Provider payout failed</Badge>
      </Inline>
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    children: "Badge",
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Badge Visual QA</Text>

      <Text color="secondary">
        Badges should wrap safely in dense layouts and remain legible with long status labels.
      </Text>

      <Inline gap="sm" wrap>
        <Badge tone="neutral">Neutral</Badge>
        <Badge tone="success">Completed Successfully</Badge>
        <Badge tone="warning">Paused for Bank Verification</Badge>
        <Badge tone="error">Third-Party Provider Payout Failed</Badge>
        <Badge tone="pending">Pending Manual Review</Badge>
        <Badge tone="processing">Processing Provider Acknowledgement</Badge>
        <Badge tone="info">Additional Information Required</Badge>
      </Inline>

      <Inline gap="sm" wrap>
        <Badge size="md" tone="success">
          Large Success Badge With Long Copy
        </Badge>
        <Badge size="md" tone="warning">
          Verification Required Before Continuing
        </Badge>
        <Badge size="md" tone="error">
          Conversion Reconciliation Failed
        </Badge>
      </Inline>
    </Stack>
  ),
};
