import type { ActivityItem } from "@/src/lib/contracts";

export type ActivityFilterKey = "all" | "processing" | "needsAction" | "completed" | "failed";

export type ActivityFilter = {
  key: ActivityFilterKey;
  label: string;
  count: number;
  selected: boolean;
};

export type ActivitySummary = {
  label: string;
  value: string;
  description: string;
};

export type ActivityModelInput = {
  activity: ActivityItem[];
  selectedFilter: ActivityFilterKey;
  loading: boolean;
  refreshing: boolean;
  error?: string | null;
};

export type ActivityModel = {
  title: string;
  subtitle: string;
  hero: {
    title: string;
    value: string;
    subtitle: string;
  };
  summaries: ActivitySummary[];
  filters: ActivityFilter[];
  visibleActivity: ActivityItem[];
  empty: {
    title: string;
    description: string;
  };
  state: {
    loading: boolean;
    refreshing: boolean;
    error?: string | null;
    totalCount: number;
    visibleCount: number;
  };
};

function isFailed(item: ActivityItem) {
  return Boolean(item.failureReason) || item.status === "FAILED";
}

function isCompleted(item: ActivityItem) {
  return Boolean(item.isTerminal) && !isFailed(item);
}

function needsAction(item: ActivityItem) {
  return Boolean(item.requiresBank || item.nextAction);
}

function isProcessing(item: ActivityItem) {
  return !item.isTerminal && !needsAction(item) && !isFailed(item);
}

function matchesFilter(item: ActivityItem, filter: ActivityFilterKey) {
  if (filter === "all") return true;
  if (filter === "processing") return isProcessing(item);
  if (filter === "needsAction") return needsAction(item);
  if (filter === "completed") return isCompleted(item);
  if (filter === "failed") return isFailed(item);

  return true;
}

function countForFilter(activity: ActivityItem[], filter: ActivityFilterKey) {
  return activity.filter((item) => matchesFilter(item, filter)).length;
}

function countXrp(activity: ActivityItem[]) {
  return activity.reduce((total, item) => {
    if (typeof item.xrpAmount !== "number") return total;

    return total + item.xrpAmount;
  }, 0);
}

function formatXrp(value: number) {
  return `${value.toLocaleString(undefined, {
    maximumFractionDigits: 6,
  })} XRP`;
}

export function createActivityModel({
  activity,
  selectedFilter,
  loading,
  refreshing,
  error,
}: ActivityModelInput): ActivityModel {
  const visibleActivity = activity.filter((item) => matchesFilter(item, selectedFilter));
  const completedCount = countForFilter(activity, "completed");
  const processingCount = countForFilter(activity, "processing");
  const needsActionCount = countForFilter(activity, "needsAction");
  const failedCount = countForFilter(activity, "failed");

  const filters: { key: ActivityFilterKey; label: string }[] = [
    {
      key: "all",
      label: "All",
    },
    {
      key: "processing",
      label: "Processing",
    },
    {
      key: "needsAction",
      label: "Needs action",
    },
    {
      key: "completed",
      label: "Completed",
    },
    {
      key: "failed",
      label: "Failed",
    },
  ];

  return {
    title: "Activity",
    subtitle: "Track conversions, payout movement, and actions that need attention.",
    hero: {
      title: "Total Conversions",
      value: String(activity.length),
      subtitle: refreshing ? "Refreshing activity…" : `${completedCount} completed`,
    },
    summaries: [
      {
        label: "Processing",
        value: String(processingCount),
        description: "Conversions still moving through the flow.",
      },
      {
        label: "Needs Action",
        value: String(needsActionCount),
        description: "Items waiting for bank or verification steps.",
      },
      {
        label: "Converted",
        value: formatXrp(countXrp(activity)),
        description: "XRP represented by loaded activity rows.",
      },
      {
        label: "Failed",
        value: String(failedCount),
        description: "Items requiring review or retry.",
      },
    ],
    filters: filters.map((filter) => ({
      ...filter,
      count: countForFilter(activity, filter.key),
      selected: selectedFilter === filter.key,
    })),
    visibleActivity,
    empty: {
      title: selectedFilter === "all" ? "No activity yet" : "No matching activity",
      description:
        selectedFilter === "all"
          ? "Add a gift card to start your first conversion."
          : "Try a different filter or refresh your activity.",
    },
    state: {
      loading,
      refreshing,
      error,
      totalCount: activity.length,
      visibleCount: visibleActivity.length,
    },
  };
}
