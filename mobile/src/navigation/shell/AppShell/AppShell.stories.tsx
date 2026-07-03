import type { Meta, StoryObj } from "@storybook/react";

import { Badge, Button, Stack, Surface, Text } from "@/src/design";

import { PRIMARY_APP_DESTINATIONS } from "../../appDestinations";
import { AppShell } from "./AppShell";

const noop = () => undefined;

const meta = {
  title: "Navigation/Shell/AppShell",
  component: AppShell,
} satisfies Meta<typeof AppShell>;

export default meta;

type Story = StoryObj<typeof meta>;

function WalletContent() {
  return (
    <Stack gap="lg">
      <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="sm">
        <Text variant="label" color="secondary">
          Wallet Balance
        </Text>

        <Text variant="displayMedium">97.82 XRP</Text>

        <Text variant="bodySmall" color="secondary">
          Estimated available balance after the latest completed conversion.
        </Text>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Recent Activity</Text>

        <Text variant="bodySmall" color="secondary">
          No screen migration yet. This is placeholder content inside the future app shell.
        </Text>
      </Surface>
    </Stack>
  );
}

function AddCardContent() {
  return (
    <Stack gap="lg">
      <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Add a Gift Card</Text>

        <Text variant="bodySmall" color="secondary">
          This placeholder models where the future add-card scenario will render.
        </Text>

        <Button>Scan Card</Button>
      </Surface>
    </Stack>
  );
}

function AdminContent() {
  return (
    <Stack gap="lg">
      <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="md">
        <Badge tone="warning">Admin</Badge>

        <Text variant="title">Conversion Search</Text>

        <Text variant="bodySmall" color="secondary">
          Admin tools remain routed separately. This shell only models layout composition.
        </Text>
      </Surface>
    </Stack>
  );
}

export const Variants: Story = {
  args: {
    title: "Home",
    subtitle: "Wallet balance, recent activity, and quick actions.",
    destinations: PRIMARY_APP_DESTINATIONS,
    activeKey: "home",
    children: <WalletContent />,
    onSelectDestination: noop,
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">AppShell Variants</Text>

      <AppShell
        title="Home"
        subtitle="Wallet balance, recent activity, and quick actions."
        destinations={PRIMARY_APP_DESTINATIONS}
        activeKey="home"
        onSelectDestination={noop}
      >
        <WalletContent />
      </AppShell>

      <AppShell
        title="Add Card"
        subtitle="Start a new gift card conversion."
        destinations={PRIMARY_APP_DESTINATIONS}
        activeKey="addCard"
        onSelectDestination={noop}
      >
        <AddCardContent />
      </AppShell>

      <AppShell
        title="Admin tools"
        subtitle="Search and inspect conversions, event logs, and reconciliation details."
        destinations={PRIMARY_APP_DESTINATIONS}
        activeKey="admin"
        onSelectDestination={noop}
      >
        <AdminContent />
      </AppShell>
    </Stack>
  ),
};

export const States: Story = {
  args: {
    title: "Home",
    subtitle: "Wallet balance, recent activity, and quick actions.",
    destinations: PRIMARY_APP_DESTINATIONS,
    activeKey: "home",
    children: <WalletContent />,
    onSelectDestination: noop,
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">AppShell States</Text>

      <AppShell
        title="Home"
        subtitle="Loading account data while preserving shell structure."
        destinations={PRIMARY_APP_DESTINATIONS}
        activeKey="home"
        headerAccessory={<Badge tone="processing">Syncing</Badge>}
        footer={
          <Surface variant="secondary" padding="md" radius="lg" border="default">
            <Text variant="caption" color="secondary">
              Last updated just now.
            </Text>
          </Surface>
        }
        onSelectDestination={noop}
      >
        <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="sm">
          <Text variant="title">Loading Account</Text>

          <Text variant="bodySmall" color="secondary">
            Content can show loading, empty, error, or scenario states inside the shell.
          </Text>
        </Surface>
      </AppShell>
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    title: "Home",
    subtitle: "Wallet balance, recent activity, and quick actions.",
    destinations: PRIMARY_APP_DESTINATIONS,
    activeKey: "home",
    children: <WalletContent />,
    onSelectDestination: noop,
  },
  render: () => (
    <Stack gap="lg">
      <Text variant="headingLarge">AppShell Visual QA</Text>

      <Text color="secondary">
        The shell should preserve hierarchy with long titles, long subtitles, footer content, and
        dense financial cards.
      </Text>

      <AppShell
        title="Extremely Long App Shell Header For Future Screen Migration Validation"
        subtitle="This intentionally long subtitle verifies that app-shell copy wraps naturally without pushing header accessories or content outside the available width."
        destinations={PRIMARY_APP_DESTINATIONS}
        activeKey="home"
        headerAccessory={<Badge tone="info">Preview Shell</Badge>}
        footer={
          <Surface variant="secondary" padding="md" radius="lg" border="default">
            <Text variant="caption" color="secondary">
              Footer slot validates optional shell messages, sync status, or temporary operational
              banners.
            </Text>
          </Surface>
        }
        onSelectDestination={noop}
      >
        <Stack gap="lg">
          <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="sm">
            <Text variant="label" color="secondary">
              Large Financial Value
            </Text>

            <Text variant="displayMedium">17,941.56996 XRP</Text>

            <Text variant="bodySmall" color="secondary">
              Third-party payment processor convenience fee, platform fee, spread, and estimated XRP
              network fee: -$378.34004.
            </Text>
          </Surface>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">
              Long Nested Card Heading That Should Wrap Without Breaking The Shell
            </Text>

            <Text variant="bodySmall" color="secondary">
              This validates the future screen migration path: screens orchestrate data, scenarios
              compose experiences, and the app shell owns persistent navigation framing.
            </Text>
          </Surface>
        </Stack>
      </AppShell>
    </Stack>
  ),
};
