import type { Meta, StoryObj } from "@storybook/react";

import { Inline, Stack } from "../layouts";
import { Text } from "../primitives";
import { Icon } from "./Icon";
import { ICON_REGISTRY } from "./Icon.registry";

const meta = {
  title: "Foundations/Identity/Icon",
  component: Icon,
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

const iconNames = Object.keys(ICON_REGISTRY) as Array<keyof typeof ICON_REGISTRY>;

export const Variants: Story = {
  args: {
    name: "wallet",
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Icon Registry</Text>

      <Inline gap="lg" wrap>
        {iconNames.map((name) => (
          <Stack key={name} gap="xs" align="center" style={{ width: 76 }}>
            <Icon name={name} />
            <Text variant="caption" align="center" color="secondary">
              {name}
            </Text>
          </Stack>
        ))}
      </Inline>
    </Stack>
  ),
};

export const States: Story = {
  args: {
    name: "wallet",
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">Icon States</Text>

      <Inline gap="lg" wrap>
        <Icon name="wallet" color="primary" />
        <Icon name="wallet" color="secondary" />
        <Icon name="wallet" color="accent" />
        <Icon name="success" color="success" />
        <Icon name="warning" color="warning" />
        <Icon name="error" color="error" />
        <Icon name="pending" color="pending" />
        <Icon name="loader" color="processing" />
      </Inline>

      <Inline gap="lg" wrap>
        <Icon name="wallet" size="xs" />
        <Icon name="wallet" size="sm" />
        <Icon name="wallet" size="md" />
        <Icon name="wallet" size="lg" />
        <Icon name="wallet" size="xl" />
      </Inline>
    </Stack>
  ),
};
