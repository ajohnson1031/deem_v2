import type { ActivityItem } from "@/src/lib/contracts";

export type ActivityFilterKey = "all" | "completed" | "pending" | "failed";

export type ActivityFilter = {
  key: ActivityFilterKey;
  label: string;
  count: number;
  selected: boolean;
};

type NormalizedActivityItem = ActivityItem & {
  displayGroupLabel?: string;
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
  now?: Date;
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

function parseActivityDate(value?: string | null) {
  if (!value) return null;

  const parsed = new Date(value);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function startOfLocalDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function dayDiff(a: Date, b: Date) {
  const aStart = startOfLocalDay(a).getTime();
  const bStart = startOfLocalDay(b).getTime();

  return Math.round((aStart - bStart) / 86_400_000);
}

function formatGroupLabel(date: Date | null, fallback?: string | null, now = new Date()) {
  const fallbackLabel = `${fallback ?? ""}`.toLowerCase();

  if (!date) {
    if (fallbackLabel.includes("yesterday")) return "Yesterday";

    return "Today";
  }

  const diff = dayDiff(date, now);

  if (diff === 0) return "Today";
  if (diff === -1) return "Yesterday";

  return date.toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatRowTime(date: Date | null, fallback?: string | null) {
  const raw = `${fallback ?? ""}`.trim();

  if (!date) {
    const timeMatch = raw.match(/\b\d{1,2}:\d{2}(?::\d{2})?\s?(?:AM|PM)\b/i);

    return timeMatch ? timeMatch[0].replace(/:\d{2}\s/i, " ") : raw;
  }

  return date.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

function normalizeActivityItem(item: ActivityItem, now = new Date()): NormalizedActivityItem {
  const rawTimestamp = item.updatedAt ?? item.createdAt;
  const parsedDate = parseActivityDate(rawTimestamp);
  const groupLabel = formatGroupLabel(parsedDate, rawTimestamp, now);
  const rowTime = formatRowTime(parsedDate, rawTimestamp);

  return {
    ...item,
    title: normalizeActivityTitle(item),
    displayStatus: normalizeActivityStatus(item),
    displaySubtitle: normalizeActivitySubtitle(item),
    updatedAt: rowTime,
    createdAt: item.createdAt
      ? formatRowTime(parseActivityDate(item.createdAt), item.createdAt)
      : item.createdAt,
    displayGroupLabel: groupLabel,
  };
}

function getActivityGroupLabel(item: NormalizedActivityItem) {
  return item.displayGroupLabel ?? "Today";
}

function groupActivity(activity: NormalizedActivityItem[]): ActivityGroup[] {
  const groups = new Map<string, ActivityItem[]>();

  activity.forEach((item) => {
    const label = getActivityGroupLabel(item);
    const existing = groups.get(label) ?? [];

    existing.push(item);
    groups.set(label, existing);
  });

  return Array.from(groups.entries()).map(([label, items]) => ({
    label,
    items,
  }));
}

export function createActivityModel({
  activity,
  selectedFilter,
  loading,
  refreshing,
  error,
  now,
}: ActivityModelInput): ActivityModel {
  const normalizedActivity = activity.map((item) => normalizeActivityItem(item, now));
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
