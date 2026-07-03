import type { ActivityItem } from "@/src/lib/contracts";

export type ActivityFilterKey = "all" | "processing" | "needsAction" | "completed" | "failed";

export type ActivityFilter = {
  key: ActivityFilterKey;
  label: string;
  count: number;
  selected: boolean;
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

export function createActivityModel({
  activity,
  selectedFilter,
  loading,
  refreshing,
  error,
}: ActivityModelInput): ActivityModel {
  const visibleActivity = activity.filter((item) => matchesFilter(item, selectedFilter));

  const filters: Array<{ key: ActivityFilterKey; label: string }> = [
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
    subtitle: "Track every conversion, payout, and required action in one place.",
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
