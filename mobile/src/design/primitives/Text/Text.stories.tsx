import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../layouts";
import { Text } from "./Text";

const meta = {
  title: "Foundations/Typography/Text",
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

export const Variants: Story = {
  render: () => (
    <Stack gap="xl">
      <Text variant="headingLarge">Typography Variants</Text>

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
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack gap="xl">
      <Text variant="headingLarge">Typography States</Text>

      <Stack gap="md">
        {semanticColors.map((color) => (
          <Text key={color} color={color}>
            {color}
          </Text>
        ))}
      </Stack>

      <Stack gap="md">
        <Text align="left">Left aligned text</Text>
        <Text align="center">Centered text</Text>
        <Text align="right">Right aligned text</Text>
      </Stack>

      <Stack gap="md">
        <Text weight="400">Regular weight</Text>
        <Text weight="700">Bold weight</Text>
        <Text weight="900">Heavy weight</Text>
      </Stack>
    </Stack>
  ),
};

export const VisualQA: Story = {
  render: () => (
    <Stack gap="xl">
      <Text variant="headingLarge">Typography Visual QA</Text>

      <Text variant="displayMedium">$18,294.91</Text>

      <Text variant="headingMedium">17,941.56996 XRP</Text>

      <Text variant="title">
        Extremely Long Financial Transaction Heading That Should Wrap Without Clipping Or Escaping
        Its Container
      </Text>

      <Text variant="body">
        Deem converts eligible prepaid gift card balances into XRP using a secure, auditable
        conversion pipeline while providing real-time visibility into every step of the transaction
        lifecycle. This intentionally long paragraph validates wrapping, line height, readability,
        and spacing under realistic product copy.
      </Text>

      <Text variant="bodySmall" color="secondary">
        Third-party payment processor convenience fee, platform fee, spread, and estimated XRP
        network fee: -$378.34004
      </Text>

      <Text variant="caption" color="tertiary">
        This caption intentionally contains a long explanation so we can validate that supporting
        text remains readable without overwhelming the surrounding content.
      </Text>

      <Text align="right" variant="title">
        Right-aligned large value: $999,999.99999
      </Text>
    </Stack>
  ),
};
