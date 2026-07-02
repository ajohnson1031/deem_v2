import type { Meta, StoryObj } from "@storybook/react";

import { Inline, Stack } from "../../layouts";
import { Text } from "../Text";
import { Chip } from "./Chip";

const meta = {
  title: "Foundations/Status/Chip",
  component: Chip,
} satisfies Meta<typeof Chip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    children: "Chip",
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Chip Variants</Text>

      <Inline gap="sm" wrap>
        <Chip>Neutral</Chip>
        <Chip selected>Selected</Chip>
        <Chip tone="primary" selected>
          Primary
        </Chip>
        <Chip tone="success" selected>
          Success
        </Chip>
        <Chip tone="warning" selected>
          Warning
        </Chip>
        <Chip tone="error" selected>
          Error
        </Chip>
      </Inline>
    </Stack>
  ),
};

export const States: Story = {
  args: {
    children: "Chip",
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Chip States</Text>

      <Inline gap="sm" wrap>
        <Chip>Unselected</Chip>
        <Chip selected>Selected</Chip>
        <Chip disabled>Disabled</Chip>
        <Chip selected disabled>
          Selected disabled
        </Chip>
      </Inline>
    </Stack>
  ),
};
