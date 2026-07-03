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

export const VisualQA: Story = {
  args: {
    icon: <Icon name="search" />,
    accessibilityLabel: "Search",
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">IconButton Visual QA</Text>

      <Text color="secondary">
        Icon buttons should remain distinguishable across variants, sizes, and dense action groups.
      </Text>

      <Stack gap="md">
        <IconButton icon={<Icon name="search" />} accessibilityLabel="Search conversions" />

        <IconButton
          variant="secondary"
          icon={<Icon name="settings" />}
          accessibilityLabel="Open settings"
        />

        <IconButton
          variant="danger"
          icon={<Icon name="close" color="inverse" />}
          accessibilityLabel="Close modal"
        />

        <IconButton
          size="lg"
          icon={<Icon name="menu" />}
          accessibilityLabel="Open navigation menu"
        />

        <IconButton
          disabled
          variant="secondary"
          icon={<Icon name="settings" />}
          accessibilityLabel="Disabled settings"
        />
      </Stack>
    </Stack>
  ),
};
