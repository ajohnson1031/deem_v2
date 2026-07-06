import type { ActivityItem } from "@/src/lib/contracts";

export type ActivityFilterKey = "all" | "completed" | "pending" | "failed";

export type ActivityFilter = {
  key: ActivityFilterKey;
  label: string;
  count: number;
  selected: boolean;
};

export type ActivityGroup = {
  label: string;
  items: ActivityItem[];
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
  filters: ActivityFilter[];
  visibleActivity: ActivityItem[];
  activityGroups: ActivityGroup[];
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
  const status = `${item.displayStatus ?? item.status ?? ""}`.toLowerCase();

  return Boolean(item.failureReason) || status.includes("fail") || status.includes("error");
}

function isCompleted(item: ActivityItem) {
  const status = `${item.displayStatus ?? item.status ?? ""}`.toLowerCase();

  return (Boolean(item.isTerminal) || status.includes("complete")) && !isFailed(item);
}

function isPending(item: ActivityItem) {
  return !isCompleted(item) && !isFailed(item);
}

function matchesFilter(item: ActivityItem, filter: ActivityFilterKey) {
  if (filter === "all") return true;
  if (filter === "completed") return isCompleted(item);
  if (filter === "pending") return isPending(item);
  if (filter === "failed") return isFailed(item);

  return true;
}

function countForFilter(activity: ActivityItem[], filter: ActivityFilterKey) {
  return activity.filter((item) => matchesFilter(item, filter)).length;
}

function getActivityGroupLabel(item: ActivityItem) {
  const timestamp = `${item.updatedAt ?? item.createdAt ?? ""}`.toLowerCase();

  if (timestamp.includes("yesterday")) return "Yesterday";

  return "Today";
}

function groupActivity(activity: ActivityItem[]): ActivityGroup[] {
  const labels = ["Today", "Yesterday"] as const;

  return labels
    .map((label) => ({
      label,
      items: activity.filter((item) => getActivityGroupLabel(item) === label),
    }))
    .filter((group) => group.items.length > 0);
}

export function createActivityModel({
  activity,
  selectedFilter,
  loading,
  refreshing,
  error,
}: ActivityModelInput): ActivityModel {
  const visibleActivity = activity.filter((item) => matchesFilter(item, selectedFilter));

  const filters: { key: ActivityFilterKey; label: string }[] = [
    {
      key: "all",
      label: "All",
    },
    {
      key: "completed",
      label: "Completed",
    },
    {
      key: "pending",
      label: "Pending",
    },
    {
      key: "failed",
      label: "Failed",
    },
  ];

  return {
    title: "Activity",
    filters: filters.map((filter) => ({
      ...filter,
      count: countForFilter(activity, filter.key),
      selected: selectedFilter === filter.key,
    })),
    visibleActivity,
    activityGroups: groupActivity(visibleActivity),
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
