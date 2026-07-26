import type { Meta, StoryObj } from "@storybook/react";

import { Stack, Surface, Text } from "@/src/design";
import type { ActivityItem } from "@/src/lib/contracts";
import { createHomeModel } from "@/src/screens/home";

import { HomeScenario } from "./HomeScenario";

const noop = () => undefined;

const activity: ActivityItem[] = [
  {
    id: "activity-1",
    conversionId: "conversion-1",
    status: "COMPLETED",
    displayStatus: "Completed",
    displaySubtitle: "Recent Visa conversion completed successfully.",
    isTerminal: true,
    sourceAmount: { cents: 7500, currency: "USD" },
    xrpAmount: 102.4,
    giftCard: { brand: "Visa", last4: "1234" },
    updatedAt: "2026-07-25T09:41:00.000Z",
  },
  {
    id: "activity-2",
    conversionId: "conversion-2",
    status: "XRP_PURCHASE_PENDING",
    displayStatus: "Processing",
    displaySubtitle: "Amazon card conversion in progress.",
    isTerminal: false,
    processingPercent: 62,
    estimatedCompletionMinutes: 3,
    sourceAmount: { cents: 7500, currency: "USD" },
    xrpAmount: 102.4,
    giftCard: { brand: "Amazon", last4: "5678" },
    updatedAt: "2026-07-25T09:41:00.000Z",
  },
];

function ActivityListFixture() {
  return (
    <Stack gap="md">
      {activity.map((item) => (
        <Surface
          key={item.id}
          variant="secondary"
          padding="lg"
          radius="xl"
          border="default"
          gap="xs"
        >
          <Text variant="label">{item.displayStatus}</Text>
          <Text color="secondary">{item.displaySubtitle}</Text>
        </Surface>
      ))}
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
    model: createHomeModel({
      wallet: {
        id: "wallet-1",
        xrp: 145.28,
        xrpDrops: 145280000,
      },
      activity,
      banks: [{ id: "bank-1", displayLabel: "Chase Checking" }],
      token: "token",
      userId: "aaron",
      kycStatus: "VERIFIED",
      apiBaseUrl: "http://localhost:3000",
      loading: false,
      signingOut: false,
    }),
    activityList: <ActivityListFixture />,
    onQuickAction: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
    onSelectConversion: noop,
    onLinkBank: noop,
    onOpenWallet: noop,
  },
};

export const Empty: Story = {
  args: {
    model: createHomeModel({
      wallet: null,
      activity: [],
      banks: [],
      token: "token",
      userId: "aaron",
      kycStatus: null,
      apiBaseUrl: "http://localhost:3000",
      loading: false,
      signingOut: false,
    }),
    activityList: null,
    onQuickAction: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
    onSelectConversion: noop,
    onLinkBank: noop,
    onOpenWallet: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createHomeModel({
      wallet: null,
      activity: [],
      banks: [],
      token: "token",
      userId: "aaron",
      kycStatus: null,
      apiBaseUrl: "http://localhost:3000",
      loading: true,
      signingOut: false,
    }),
    activityList: null,
    onQuickAction: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
    onSelectConversion: noop,
    onLinkBank: noop,
    onOpenWallet: noop,
  },
};

export const Error: Story = {
  args: {
    model: createHomeModel({
      wallet: null,
      activity,
      banks: [],
      token: "token",
      userId: "aaron",
      kycStatus: null,
      apiBaseUrl: "http://localhost:3000",
      loadError: "Unable to load account data.",
      loading: false,
      signingOut: false,
    }),
    activityList: <ActivityListFixture />,
    onQuickAction: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
    onSelectConversion: noop,
    onLinkBank: noop,
    onOpenWallet: noop,
  },
};

export const BlockedOnBankLink: Story = {
  args: {
    model: createHomeModel({
      wallet: { id: "wallet-1", xrp: 145.28, xrpDrops: 145280000 },
      activity: [
        activity[0],
        {
          id: "activity-3",
          conversionId: "conversion-3",
          status: "PAYOUT_PENDING",
          displayStatus: "Waiting for bank account",
          displaySubtitle: "Link a bank to cash out",
          nextAction: "LINK_BANK",
          requiresBank: true,
          isTerminal: false,
          sourceAmount: { cents: 2500, currency: "USD" },
          xrpAmount: 34.1,
          giftCard: { brand: "Amazon", last4: "3456" },
          updatedAt: "2026-07-25T09:41:00.000Z",
        },
      ],
      banks: [],
      token: "token",
      userId: "aaron",
      kycStatus: "VERIFIED",
      apiBaseUrl: "http://localhost:3000",
      loading: false,
      signingOut: false,
    }),
    activityList: null,
    onQuickAction: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
    onSelectConversion: noop,
    onLinkBank: noop,
    onOpenWallet: noop,
  },
};

export const FailedConversion: Story = {
  args: {
    model: createHomeModel({
      wallet: { id: "wallet-1", xrp: 145.28, xrpDrops: 145280000 },
      activity: [
        activity[0],
        {
          id: "activity-4",
          conversionId: "conversion-4",
          status: "FAILED",
          displayStatus: "Failed",
          displaySubtitle: "Card balance couldn't be verified",
          failureReason: "Card balance couldn't be verified",
          isTerminal: true,
          sourceAmount: { cents: 6000, currency: "USD" },
          giftCard: { brand: "Visa", last4: "7788" },
          updatedAt: "2026-07-25T09:41:00.000Z",
        },
      ],
      banks: [{ id: "bank-1", displayLabel: "Chase Checking" }],
      token: "token",
      userId: "aaron",
      kycStatus: "VERIFIED",
      apiBaseUrl: "http://localhost:3000",
      loading: false,
      signingOut: false,
    }),
    activityList: null,
    onQuickAction: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
    onSelectConversion: noop,
    onLinkBank: noop,
    onOpenWallet: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createHomeModel({
      wallet: {
        id: "wallet-long",
        xrp: 17941.569969,
        xrpDrops: 17941569969,
      },
      activity,
      banks: [{ id: "bank-1", displayLabel: "Chase Checking" }],
      token: "token",
      userId: "aaron.with.a.very.long.identifier",
      kycStatus: "VERIFIED",
      apiBaseUrl: "http://localhost:3000/with/a/very/long/path",
      loading: false,
      signingOut: true,
    }),
    activityList: <ActivityListFixture />,
    onQuickAction: noop,
    onRefresh: noop,
    onOpenAdmin: noop,
    onSignOut: noop,
    onSelectConversion: noop,
    onLinkBank: noop,
    onOpenWallet: noop,
  },
};
