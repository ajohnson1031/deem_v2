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
    xrpAmount: 102.4,
    updatedAt: "Today, 9:41 AM",
  },
  {
    id: "activity-2",
    conversionId: "conversion-2",
    status: "PROCESSING",
    displayStatus: "Processing",
    displaySubtitle: "Amazon card conversion in progress.",
    isTerminal: false,
    xrpAmount: 41.2,
    updatedAt: "ETA 12m",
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
  },
};
