import type { Meta, StoryObj } from "@storybook/react";

import { Icon } from "../../icons";
import { Stack } from "../../layouts";
import { Text } from "../Text";
import { Button } from "./Button";

const meta = {
  title: "Foundations/Buttons/Button",
  component: Button,
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    children: "Button",
  },
  render: () => (
    <Stack gap="md">
      <Text variant="headingLarge">Button Variants</Text>

      <Button>Primary</Button>

      <Button variant="secondary">Secondary</Button>

      <Button variant="ghost">Ghost</Button>

      <Button variant="danger">Danger</Button>

      <Button variant="info">Info</Button>
    </Stack>
  ),
};

export const States: Story = {
  args: {
    children: "Button",
  },
  render: () => (
    <Stack gap="md">
      <Text variant="headingLarge">Button States</Text>

      <Button disabled>Disabled</Button>

      <Button loading>Loading</Button>

      <Button fullWidth>Full Width</Button>

      <Button size="md">Medium</Button>

      <Button size="lg">Large</Button>

      <Button leftAccessory={<Icon name="wallet" color="inverse" size="sm" />}>Left Icon</Button>

      <Button rightAccessory={<Icon name="arrowRight" color="inverse" size="sm" />}>
        Right Icon
      </Button>
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    children: "Button",
  },
  render: () => (
    <Stack gap="xl">
      <Text variant="headingLarge">Button Visual QA</Text>

      <Stack gap="md">
        <Text variant="title">Variants</Text>
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
      </Stack>

      <Stack gap="md">
        <Text variant="title">Disabled</Text>
        <Button disabled>Primary Disabled</Button>
        <Button variant="secondary" disabled>
          Secondary Disabled
        </Button>
        <Button variant="ghost" disabled>
          Ghost Disabled
        </Button>
        <Button variant="danger" disabled>
          Danger Disabled
        </Button>
      </Stack>

      <Stack gap="md">
        <Text variant="title">Loading</Text>
        <Button loading>Primary Loading</Button>
        <Button variant="secondary" loading>
          Secondary Loading
        </Button>
        <Button variant="danger" loading>
          Danger Loading
        </Button>
      </Stack>

      <Stack gap="md">
        <Text variant="title">Sizes</Text>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </Stack>

      <Stack gap="md">
        <Text variant="title">Icons</Text>
        <Button leftAccessory={<Icon name="wallet" color="inverse" size="sm" />}>Left Icon</Button>
        <Button
          variant="secondary"
          leftAccessory={<Icon name="wallet" color="primary" size="sm" />}
        >
          Secondary Left Icon
        </Button>
        <Button rightAccessory={<Icon name="arrowRight" color="inverse" size="sm" />}>
          Right Icon
        </Button>
      </Stack>
    </Stack>
  ),
};
