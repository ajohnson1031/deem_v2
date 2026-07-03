import type { Meta, StoryObj } from "@storybook/react";

import { Stack, Surface, Text } from "@/src/design";
import type { ActivityItem } from "@/src/lib/contracts";
import { createActivityModel } from "@/src/screens/activity";

import { ActivityScenario } from "./ActivityScenario";

const noop = () => undefined;

const activity: ActivityItem[] = [
  {
    id: "activity-1",
    conversionId: "conversion-1",
    status: "COMPLETED",
    displayStatus: "Completed",
    displaySubtitle: "Visa gift card converted successfully.",
    isTerminal: true,
    xrpAmount: 102.4,
    updatedAt: "2026-07-03T18:04:00.000Z",
  },
  {
    id: "activity-2",
    conversionId: "conversion-2",
    status: "XRP_PURCHASE_PENDING",
    displayStatus: "Purchasing XRP",
    displaySubtitle: "Your conversion is still processing.",
    isTerminal: false,
    xrpAmount: 41.2,
    updatedAt: "2026-07-03T18:08:00.000Z",
  },
  {
    id: "activity-3",
    conversionId: "conversion-3",
    status: "PAYOUT_PENDING",
    displayStatus: "Bank needed",
    displaySubtitle: "Link a bank account to continue payout.",
    requiresBank: true,
    isTerminal: false,
    updatedAt: "2026-07-03T18:10:00.000Z",
  },
];

function ActivityListFixture() {
  return (
    <Stack gap="md">
      {activity.map((item) => (
        <Surface
          key={item.id}
          variant="elevated"
          padding="lg"
          radius="xl"
          border="default"
          gap="xs"
        >
          <Text variant="title">{item.displayStatus}</Text>
          <Text color="secondary">{item.displaySubtitle}</Text>
        </Surface>
      ))}
    </Stack>
  );
}

const meta = {
  title: "Scenarios/Activity",
  component: ActivityScenario,
} satisfies Meta<typeof ActivityScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createActivityModel({
      activity,
      selectedFilter: "all",
      loading: false,
      refreshing: false,
      error: null,
    }),
    activityList: <ActivityListFixture />,
    onRefresh: noop,
    onAddCard: noop,
    onSelectFilter: noop,
  },
};

export const Processing: Story = {
  args: {
    model: createActivityModel({
      activity,
      selectedFilter: "processing",
      loading: false,
      refreshing: false,
      error: null,
    }),
    activityList: <ActivityListFixture />,
    onRefresh: noop,
    onAddCard: noop,
    onSelectFilter: noop,
  },
};

export const Empty: Story = {
  args: {
    model: createActivityModel({
      activity: [],
      selectedFilter: "all",
      loading: false,
      refreshing: false,
      error: null,
    }),
    activityList: null,
    onRefresh: noop,
    onAddCard: noop,
    onSelectFilter: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createActivityModel({
      activity: [],
      selectedFilter: "all",
      loading: true,
      refreshing: false,
      error: null,
    }),
    activityList: null,
    onRefresh: noop,
    onAddCard: noop,
    onSelectFilter: noop,
  },
};

export const Error: Story = {
  args: {
    model: createActivityModel({
      activity,
      selectedFilter: "all",
      loading: false,
      refreshing: false,
      error: "Unable to load activity.",
    }),
    activityList: <ActivityListFixture />,
    onRefresh: noop,
    onAddCard: noop,
    onSelectFilter: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createActivityModel({
      activity: [
        ...activity,
        {
          id: "activity-long",
          conversionId: "conversion-long",
          status: "FAILED",
          displayStatus: "Failed after provider reconciliation",
          displaySubtitle:
            "This intentionally long subtitle validates wrapping behavior for dense conversion activity rows and recovery states.",
          failureReason: "Provider declined the request.",
          isTerminal: true,
          updatedAt: "2026-07-03T18:14:00.000Z",
        },
      ],
      selectedFilter: "all",
      loading: false,
      refreshing: true,
      error: "Background refresh had a transient issue, but cached activity is still visible.",
    }),
    activityList: <ActivityListFixture />,
    onRefresh: noop,
    onAddCard: noop,
    onSelectFilter: noop,
  },
};
