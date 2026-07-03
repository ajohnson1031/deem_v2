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

export const VisualQA: Story = {
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Surface Visual QA</Text>

      <Text color="secondary">
        Surfaces should preserve hierarchy when nested, when copy is long, and when financial values
        are large.
      </Text>

      <Surface variant="secondary" padding="xl" radius="xl" border="default" gap="lg">
        <Text variant="title">Outer Secondary Surface</Text>

        <Text color="secondary">
          This intentionally long description validates that parent surfaces maintain readable
          spacing and do not flatten hierarchy.
        </Text>

        <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="md">
          <Text variant="title">Nested Elevated Surface</Text>

          <Text color="secondary">
            Third-party payment processor convenience fee and network reconciliation adjustment:
            -$18,294.00996
          </Text>
        </Surface>

        <Surface variant="primary" padding="lg" radius="xl" border="strong" gap="md">
          <Text variant="title">Nested Primary Control Surface</Text>

          <Text color="secondary">
            Interactive controls should never visually disappear into their parent surface.
          </Text>
        </Surface>
      </Surface>

      <Surface variant="inverse" padding="xl" radius="xl" gap="md">
        <Text variant="title" color="inverse">
          Inverse Surface With Long Content
        </Text>

        <Text color="inverse">
          Large financial values should remain legible against inverse surfaces: 17,941.56996 XRP.
        </Text>
      </Surface>
    </Stack>
  ),
};
