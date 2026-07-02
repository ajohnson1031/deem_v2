import type { Meta, StoryObj } from "@storybook/react";

import { Icon } from "../../icons";
import { Stack } from "../../layouts";
import { Text } from "../Text";
import { IconButton } from "./IconButton";

const meta = {
  title: "Foundations/Buttons/IconButton",
  component: IconButton,
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    icon: <Icon name="search" />,
    accessibilityLabel: "Search",
  },
  render: () => (
    <Stack gap="md">
      <Text variant="headingLarge">IconButton Variants</Text>

      <IconButton icon={<Icon name="search" />} accessibilityLabel="Search" />

      <IconButton
        variant="secondary"
        icon={<Icon name="settings" />}
        accessibilityLabel="Settings"
      />

      <IconButton
        variant="danger"
        icon={<Icon name="close" color="inverse" />}
        accessibilityLabel="Close"
      />
    </Stack>
  ),
};

export const States: Story = {
  args: {
    icon: <Icon name="search" />,
    accessibilityLabel: "Search",
  },
  render: () => (
    <Stack gap="md">
      <Text variant="headingLarge">IconButton States</Text>

      <IconButton icon={<Icon name="search" />} accessibilityLabel="Search" />

      <IconButton size="lg" icon={<Icon name="menu" />} accessibilityLabel="Menu" />

      <IconButton
        disabled
        variant="secondary"
        icon={<Icon name="settings" />}
        accessibilityLabel="Disabled settings"
      />
    </Stack>
  ),
};
