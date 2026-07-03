import type { Meta, StoryObj } from "@storybook/react";

import { Button, EmptyState, Stack, Surface, Text } from "@/src/design";

import type { HomeModel } from "@/src/screens/home";
import { HomeScenario } from "./HomeScenario";

const noop = () => undefined;

const baseModel: HomeModel = {
  wallet: {
    title: "Wallet balance",
    fiatValue: "$382.44",
    cryptoValue: "145.28 XRP",
    subtitle: "145,280,000 drops",
    trendLabel: "XRP balance",
  },
  quickActions: [
    {
      key: "addCard",
      label: "Add Card",
      description: "Register a new gift card.",
    },
    {
      key: "refresh",
      label: "Refresh",
      description: "Sync wallet and activity.",
    },
  ],
  recentConversion: {
    id: "conversion-1",
    title: "Visa Gift Card",
    subtitle: "•••• 1234",
    amountLabel: "102.4 XRP",
    statusLabel: "Completed",
    tone: "success",
    timestampLabel: "Today, 9:41 AM",
  },
  inProgressConversion: {
    id: "conversion-2",
    title: "Amazon eGift Card",
    subtitle: "•••• 5678",
    amountLabel: "41.2 XRP",
    statusLabel: "Processing",
    tone: "processing",
    timestampLabel: "ETA 2m",
  },
  activityCount: 2,
  devStatus: [
    {
      label: "API",
      value: "http://localhost:3000",
    },
    {
      label: "Authenticated",
      value: "Yes",
    },
    {
      label: "User ID",
      value: "demo-user",
    },
    {
      label: "KYC Status",
      value: "VERIFIED",
    },
    {
      label: "Linked Banks",
      value: "1",
    },
    {
      label: "Activity Items",
      value: "2",
    },
  ],
  loading: false,
  signingOut: false,
};

function ActivityList() {
  return (
    <Stack gap="md">
      <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="xs">
        <Text variant="title">Visa Gift Card</Text>
        <Text color="secondary">Completed • +102.4 XRP</Text>
      </Surface>

      <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="xs">
        <Text variant="title">Amazon eGift Card</Text>
        <Text color="secondary">Processing • +41.2 XRP</Text>
      </Surface>
    </Stack>
  );
}

const meta = {
  title: "Scenarios/Home",
  component: HomeScenario,
} satisfies Meta<typeof HomeScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: baseModel,
    activityList: <ActivityList />,
    onAddCard: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
  },
};

export const Loading: Story = {
  args: {
    model: {
      ...baseModel,
      loading: true,
      activityCount: 0,
    },
    activityList: null,
    onAddCard: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
  },
};

export const Empty: Story = {
  args: {
    model: {
      ...baseModel,
      recentConversion: null,
      inProgressConversion: null,
      activityCount: 0,
      loading: false,
    },
    activityList: (
      <EmptyState
        title="No activity yet"
        description="Add a gift card to start your first conversion."
        action={<Button>Add Card</Button>}
      />
    ),
    onAddCard: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
  },
};

export const Error: Story = {
  args: {
    model: {
      ...baseModel,
      loadError: "Unable to load account data.",
    },
    activityList: <ActivityList />,
    onAddCard: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: {
      ...baseModel,
      wallet: {
        title: "Wallet balance",
        fiatValue: "$999,999.99",
        cryptoValue: "17,941.56996 XRP",
        subtitle: "17,941,569,960 drops",
        trendLabel: "Large XRP balance validation",
      },
      recentConversion: {
        id: "long-conversion-1",
        title: "Extremely Long Visa Gift Card Conversion Title",
        subtitle: "Card ending in •••• 1234 with a long provider subtitle",
        amountLabel: "17,941.56996 XRP",
        statusLabel: "Completed",
        tone: "success",
        timestampLabel: "Today, 9:41 AM",
      },
      inProgressConversion: {
        id: "long-conversion-2",
        title: "Amazon eGift Card Conversion Waiting For Provider Acknowledgement",
        subtitle: "Provider reconciliation, value exchange, and payout finalization in progress",
        amountLabel: "41.234567 XRP",
        statusLabel: "Processing",
        tone: "processing",
        timestampLabel: "ETA 12m",
      },
    },
    activityList: <ActivityList />,
    onAddCard: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
  },
};
