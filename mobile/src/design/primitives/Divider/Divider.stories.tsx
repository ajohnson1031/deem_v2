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
