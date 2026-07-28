import type { Meta, StoryObj } from "@storybook/react";

import type { ActivityItem } from "@/src/lib/contracts";
import { createActivityModel } from "@/src/screens/activity";

import { ActivityScenario } from "./ActivityScenario";

const noop = () => undefined;

const activity: ActivityItem[] = [
  {
    id: "activity-1",
    conversionId: "conversion-1",
    giftCard: { brand: "Visa", last4: "1234" },
    status: "COMPLETED",
    displayStatus: "Completed",
    displaySubtitle: "Completed",
    isTerminal: true,
    xrpAmount: 102.4,
    updatedAt: "9:41 AM",
  },
  {
    id: "activity-2",
    conversionId: "conversion-2",
    giftCard: { brand: "Amazon", last4: "5678" },
    status: "XRP_PURCHASE_PENDING",
    displayStatus: "Processing",
    displaySubtitle: "Processing",
    isTerminal: false,
    xrpAmount: 41.2,
    updatedAt: "9:45 AM",
  },
  {
    id: "activity-3",
    conversionId: "conversion-3",
    giftCard: { brand: "Target", last4: "9012" },
    status: "COMPLETED",
    displayStatus: "Completed",
    displaySubtitle: "Completed",
    isTerminal: true,
    xrpAmount: 31.6,
    updatedAt: "Yesterday 4:41 PM",
  },
  {
    id: "activity-4",
    conversionId: "conversion-4",
    giftCard: { brand: "Best Buy", last4: "3456" },
    status: "FAILED",
    displayStatus: "Failed",
    displaySubtitle: "Failed",
    failureReason: "Provider declined the request.",
    isTerminal: true,
    xrpAmount: 0,
    updatedAt: "Yesterday 10:06 AM",
  },
  {
    id: "activity-5",
    kind: "withdrawal",
    bankAccount: { provider: "Chase", last4: "4321" },
    status: "COMPLETED",
    displayStatus: "Completed",
    displaySubtitle: "Withdrawal submitted",
    isTerminal: true,
    xrpAmount: 50,
    updatedAt: "Yesterday 10:11 PM",
  },
];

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
    onRefresh: noop,
    onSelectFilter: noop,
    onOpenActivity: noop,
  },
};

export const Pending: Story = {
  args: {
    model: createActivityModel({
      activity,
      selectedFilter: "pending",
      loading: false,
      refreshing: false,
      error: null,
    }),
    onRefresh: noop,
    onSelectFilter: noop,
    onOpenActivity: noop,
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
    onRefresh: noop,
    onSelectFilter: noop,
    onOpenActivity: noop,
  },
};

export const FilteredEmpty: Story = {
  args: {
    model: createActivityModel({
      activity,
      selectedFilter: "failed",
      loading: false,
      refreshing: false,
      error: null,
    }),
    onRefresh: noop,
    onSelectFilter: noop,
    onOpenActivity: noop,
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
    onRefresh: noop,
    onSelectFilter: noop,
    onOpenActivity: noop,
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
    onRefresh: noop,
    onSelectFilter: noop,
    onOpenActivity: noop,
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
          giftCard: { brand: "Chase", last4: "7743" },
          status: "FAILED",
          displayStatus: "Failed after provider reconciliation",
          displaySubtitle:
            "This intentionally long subtitle validates wrapping behavior for dense conversion activity rows and recovery states.",
          failureReason: "Provider declined the request.",
          isTerminal: true,
          xrpAmount: 8.44,
          updatedAt: "Yesterday 10:14 AM",
        },
      ],
      selectedFilter: "all",
      loading: false,
      refreshing: true,
      error: null,
    }),
    onRefresh: noop,
    onSelectFilter: noop,
    onOpenActivity: noop,
  },
};
