import type { ActivityItem } from "@/src/lib/contracts";
import { formatDateTime } from "@/src/lib/format";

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

function titleCaseWords(value: string) {
  return value
    .replace(/[_-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function normalizeActivityTitle(item: ActivityItem) {
  const rawTitle = `${item.title ?? item.type ?? ""}`.trim();
  const normalized = rawTitle.toLowerCase();

  if (!rawTitle || normalized === "conversion") return "Gift Card Conversion";
  if (normalized === "cashout" || normalized === "cash out" || normalized === "cash-out") {
    return "Cash-out";
  }

  if (normalized === "egift" || normalized === "e gift") return "eGift Card";

  return titleCaseWords(rawTitle).replace(/\bEgift\b/g, "eGift");
}

function normalizeActivityStatus(item: ActivityItem) {
  const rawStatus = `${item.displayStatus ?? item.status ?? ""}`.trim().toLowerCase();

  if (isFailed(item)) return "Failed";
  if (rawStatus.includes("process")) return "Processing";
  if (rawStatus.includes("pending")) return "Pending";
  if (rawStatus.includes("complete") || rawStatus.includes("success")) return "Completed";

  return rawStatus ? titleCaseWords(rawStatus) : "Updated";
}

function normalizeActivitySubtitle(item: ActivityItem) {
  const rawSubtitle = `${item.displaySubtitle ?? item.subtitle ?? ""}`.trim();

  if (!rawSubtitle) {
    if (isFailed(item)) return item.failureReason ?? "Review this activity";
    if (isPending(item)) return "Conversion in progress";

    return "Conversion complete";
  }

  const lower = rawSubtitle.toLowerCase();

  if (lower === "cashout complete") return "Cash-out complete";
  if (lower === "cashout pending") return "Cash-out pending";

  return rawSubtitle;
}

function normalizeActivityTime(value?: string | null) {
  if (!value) return undefined;

  return formatDateTime(value);
}

function normalizeActivityItem(item: ActivityItem): ActivityItem {
  return {
    ...item,
    title: normalizeActivityTitle(item),
    displayStatus: normalizeActivityStatus(item),
    displaySubtitle: normalizeActivitySubtitle(item),
    updatedAt: normalizeActivityTime(item.updatedAt) ?? item.updatedAt,
    createdAt: normalizeActivityTime(item.createdAt) ?? item.createdAt,
  };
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
  const normalizedActivity = activity.map(normalizeActivityItem);
  const visibleActivity = normalizedActivity.filter((item) => matchesFilter(item, selectedFilter));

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
      count: countForFilter(normalizedActivity, filter.key),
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
      totalCount: normalizedActivity.length,
      visibleCount: visibleActivity.length,
    },
  };
}
