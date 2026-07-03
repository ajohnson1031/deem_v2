import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../layouts";
import { Text } from "../Text";
import { Divider } from "./Divider";

const meta = {
  title: "Foundations/Divider/Divider",
  component: Divider,
} satisfies Meta<typeof Divider>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Divider Variants</Text>

      <Text>Default Divider</Text>
      <Divider />

      <Text>Inset Divider</Text>
      <Divider inset />

      <Text>Small Spacing</Text>
      <Divider spacing="sm" />

      <Text>Large Spacing</Text>
      <Divider spacing="xl" />
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack gap="md">
      <Text variant="headingLarge">Divider in Content</Text>

      <Text variant="title">Quote Summary</Text>
      <Text color="secondary">Gift Card Value: $100.00</Text>

      <Divider />

      <Text color="secondary">Fees: -$2.18</Text>

      <Divider />

      <Text variant="title">You Receive: $97.82</Text>
    </Stack>
  ),
};

export const VisualQA: Story = {
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Divider Visual QA</Text>

      <Text color="secondary">
        Dividers should preserve rhythm in dense financial summaries with long content.
      </Text>

      <Stack gap="md">
        <Text variant="title">Extremely Long Quote Summary Section Heading</Text>

        <Text color="secondary">
          Original stored value from third-party prepaid gift card provider: $18,294.91
        </Text>

        <Divider />

        <Text color="secondary">
          Processor convenience fee, platform fee, spread, and estimated XRP network fee:
          -$378.34004
        </Text>

        <Divider inset />

        <Text color="secondary">
          Promotional credit applied from prior failed conversion: +$25.00
        </Text>

        <Divider spacing="xl" />

        <Text variant="title">
          Total estimated user receives after all adjustments: 17,941.56996 XRP
        </Text>
      </Stack>
    </Stack>
  ),
};
