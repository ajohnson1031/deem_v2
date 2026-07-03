import type { Meta, StoryObj } from "@storybook/react";

import { Stack, Surface, Text } from "@/src/design";

import { PRIMARY_APP_DESTINATIONS } from "../../appDestinations";
import { getBottomNavDestinations } from "../../bottomNav";
import type { AppDestination } from "../../navigation.types";
import { AppTabBar } from "./AppTabBar";

const destinations = getBottomNavDestinations(PRIMARY_APP_DESTINATIONS);

const visualDestinations: AppDestination[] = destinations.map((destination) => {
  if (destination.key === "addCard") {
    return {
      ...destination,
      shortLabel: "Add Gift Card",
      label: "Add Gift Card",
    };
  }

  if (destination.key === "admin") {
    return {
      ...destination,
      shortLabel: "Admin Tools",
      label: "Admin Tools",
    };
  }

  return destination;
});

const noop = () => undefined;

const meta = {
  title: "Navigation/Shell/AppTabBar",
  component: AppTabBar,
} satisfies Meta<typeof AppTabBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    destinations,
    activeKey: "home",
    onSelect: noop,
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">AppTabBar Variants</Text>

      <AppTabBar destinations={destinations} activeKey="home" onSelect={noop} />
      <AppTabBar destinations={destinations} activeKey="addCard" onSelect={noop} />
      <AppTabBar destinations={destinations} activeKey="admin" onSelect={noop} />
    </Stack>
  ),
};

export const States: Story = {
  args: {
    destinations,
    activeKey: "home",
    onSelect: noop,
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">AppTabBar States</Text>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Default Shell State</Text>
        <AppTabBar destinations={destinations} activeKey="home" onSelect={noop} />
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Action-Focused State</Text>
        <AppTabBar destinations={destinations} activeKey="addCard" onSelect={noop} />
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Admin State</Text>
        <AppTabBar destinations={destinations} activeKey="admin" onSelect={noop} />
      </Surface>
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    destinations,
    activeKey: "home",
    onSelect: noop,
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">AppTabBar Visual QA</Text>

      <Text color="secondary">
        The app tab bar should preserve clear hierarchy, touch targets, active state, and label
        containment across shell states.
      </Text>

      <Surface variant="primary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Home Active</Text>
        <AppTabBar destinations={visualDestinations} activeKey="home" onSelect={noop} />
      </Surface>

      <Surface variant="primary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Add Card Active</Text>
        <AppTabBar destinations={visualDestinations} activeKey="addCard" onSelect={noop} />
      </Surface>

      <Surface variant="primary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Admin Active</Text>
        <AppTabBar destinations={visualDestinations} activeKey="admin" onSelect={noop} />
      </Surface>
    </Stack>
  ),
};
