import type { Meta, StoryObj } from "@storybook/react";

import { Inline, Stack } from "../../layouts";
import { Text } from "../Text";
import { Avatar } from "./Avatar";

const meta = {
  title: "Foundations/Identity/Avatar",
  component: Avatar,
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    initials: "AJ",
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Avatar Variants</Text>

      <Inline gap="md" align="center">
        <Avatar initials="AJ" size="sm" />
        <Avatar initials="AJ" size="md" />
        <Avatar initials="AJ" size="lg" />
      </Inline>
    </Stack>
  ),
};

export const States: Story = {
  args: {
    initials: "AJ",
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Avatar States</Text>

      <Inline gap="md" align="center">
        <Avatar initials="AJ" />
        <Avatar initials="A" />
        <Avatar />
        <Avatar initials="Aaron Johnson" />
      </Inline>
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    initials: "AJ",
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Avatar Visual QA</Text>

      <Text color="secondary">
        Avatars should remain visually balanced with missing initials, long names, and repeated
        dense layouts.
      </Text>

      <Inline gap="md" align="center" wrap>
        <Avatar initials="AJ" size="sm" />
        <Avatar initials="AJ" size="md" />
        <Avatar initials="AJ" size="lg" />
        <Avatar initials="A" size="lg" />
        <Avatar initials="Aaron Johnson" size="lg" />
        <Avatar initials="Very Long Name" size="lg" />
        <Avatar size="lg" />
      </Inline>

      <Inline gap="sm" align="center" wrap>
        {Array.from({ length: 16 }).map((_, index) => (
          <Avatar key={index} initials={`U${index + 1}`} size={index % 3 === 0 ? "sm" : "md"} />
        ))}
      </Inline>
    </Stack>
  ),
};
