import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../layouts";
import { Text } from "../Text";
import { Surface } from "./Surface";

const meta = {
  title: "Foundations/Surface/Surface",
  component: Surface,
} satisfies Meta<typeof Surface>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Surface Variants</Text>

      <Surface variant="primary" padding="lg" border="default">
        <Text>Primary Surface</Text>
      </Surface>

      <Surface variant="secondary" padding="lg" border="default">
        <Text>Secondary Surface</Text>
      </Surface>

      <Surface variant="elevated" padding="lg" border="default">
        <Text>Elevated Surface</Text>
      </Surface>

      <Surface variant="inverse" padding="lg">
        <Text color="inverse">Inverse Surface</Text>
      </Surface>
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Surface States</Text>

      <Surface padding="sm" radius="sm" border="subtle">
        <Text>Small radius / subtle border</Text>
      </Surface>

      <Surface padding="lg" radius="lg" border="default" elevation="card">
        <Text>Card elevation</Text>
      </Surface>

      <Surface padding="xl" radius="xl" border="strong" elevation="modal">
        <Text>Modal elevation / strong border</Text>
      </Surface>

      <Surface padding="lg" radius="xl" gap="md" border="default">
        <Text variant="title">Surface with gap</Text>
        <Text color="secondary">Children are spaced using the Surface gap prop.</Text>
      </Surface>
    </Stack>
  ),
};
