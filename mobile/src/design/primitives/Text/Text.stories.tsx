import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../layouts";
import { Text } from "./Text";

const meta = {
  title: "Design System/Primitives/Text",
  component: Text,
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

const typographyVariants = [
  "displayLarge",
  "displayMedium",
  "headingLarge",
  "headingMedium",
  "title",
  "body",
  "bodySmall",
  "label",
  "caption",
] as const;

const semanticColors = [
  "primary",
  "secondary",
  "tertiary",
  "success",
  "warning",
  "error",
  "pending",
  "processing",
] as const;

function TypographyShowcase() {
  return (
    <Stack gap="xl">
      <Text variant="headingLarge">Typography</Text>

      <Stack gap="lg">
        {typographyVariants.map((variant) => (
          <Stack key={variant} gap="xs">
            <Text variant="caption" color="tertiary">
              {variant}
            </Text>

            <Text variant={variant}>The quick brown fox jumps over the lazy dog.</Text>
          </Stack>
        ))}
      </Stack>

      <Text variant="headingLarge">Semantic Colors</Text>

      <Stack gap="md">
        {semanticColors.map((color) => (
          <Text key={color} color={color}>
            {color}
          </Text>
        ))}
      </Stack>

      <Text variant="headingLarge">Alignment</Text>

      <Stack gap="md">
        <Text align="left">Left aligned text</Text>
        <Text align="center">Centered text</Text>
        <Text align="right">Right aligned text</Text>
      </Stack>

      <Text variant="headingLarge">Long Text</Text>

      <Text variant="body">
        Deem converts eligible prepaid gift card balances into XRP using a secure, auditable
        conversion pipeline while providing real-time visibility into every step of the transaction
        lifecycle.
      </Text>
    </Stack>
  );
}

export const Showcase: Story = {
  render: () => <TypographyShowcase />,
};
