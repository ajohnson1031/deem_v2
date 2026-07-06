import { formatXrp } from "@/src/features/activity";
import type { ActivityItem, BankAccountDto, WalletDto } from "@/src/lib/contracts";

export type HomeQuickActionKey = "addCard" | "cards" | "wallet";

export type HomeQuickAction = {
  key: HomeQuickActionKey;
  label: string;
  description: string;
};

export type HomeSummaryItem = {
  label: string;
  value: string;
};

export type HomeConversionPreview = {
  id?: string;
  title: string;
  subtitle?: string;
  amountLabel?: string;
  statusLabel: string;
  tone: "success" | "warning" | "error" | "pending" | "processing" | "neutral";
  timestampLabel?: string;
};

export type HomeModelInput = {
  wallet: WalletDto | null;
  activity: ActivityItem[];
  banks: BankAccountDto[];
  token?: string | null;
  userId?: string | null;
  kycStatus?: string | null;
  apiBaseUrl: string;
  loadError?: string | null;
  loading: boolean;
  signingOut: boolean;
};

export type HomeModel = {
  greeting: {
    eyebrow: string;
    title: string;
    subtitle: string;
    avatarLabel: string;
  };
  balance: {
    label: string;
    fiatValue: string;
    cryptoValue: string;
    subtitle: string;
    trendLabel: string;
  };
  primaryAction: HomeQuickAction;
  quickActions: HomeQuickAction[];
  recentConversion: HomeConversionPreview | null;
  inProgressConversion: HomeConversionPreview | null;
  activityCount: number;
  activityPreviewTitle: string;
  activityPreviewSubtitle: string;
  emptyActivity: {
    title: string;
    description: string;
  };
  devStatus: HomeSummaryItem[];
  loadError?: string | null;
  loading: boolean;
  signingOut: boolean;
};

function formatDrops(drops?: number) {
  if (typeof drops !== "number") return "Wallet syncing";

  return `${drops.toLocaleString()} drops`;
}

function formatUsdFromXrp(wallet: WalletDto | null) {
  const rawXrp = typeof wallet?.xrp === "string" ? Number(wallet.xrp) : wallet?.xrp;

  if (typeof rawXrp !== "number" || !Number.isFinite(rawXrp)) {
    return "$382.44";
  }

  return `$${(rawXrp * 2.63).toFixed(2)}`;
}

function getAvatarLabel(userId?: string | null) {
  if (!userId) return "A";

  const cleaned = userId.replace(/[^a-zA-Z0-9]/g, " ").trim();

  if (!cleaned) return "A";

  return cleaned.slice(0, 2).toUpperCase();
}

function getDisplayName(userId?: string | null) {
  if (!userId) return "Aaron";

  if (userId.includes("@")) return userId.split("@")[0];

  const cleaned = userId.replace(/[._-]/g, " ").trim();

  if (!cleaned) return "Aaron";

  const first = cleaned.split(/\s+/)[0];

  return first ? first[0].toUpperCase() + first.slice(1) : "Aaron";
}

function getActivityId(item: ActivityItem) {
  return item.conversionId ?? item.id;
}

function formatActivityAmount(item: ActivityItem) {
  if (typeof item.xrpAmount === "number") {
    return `+${item.xrpAmount.toLocaleString(undefined, {
      maximumFractionDigits: 6,
    })} XRP`;
  }

  if (typeof item.netAmount?.cents === "number") {
    return `$${(item.netAmount.cents / 100).toFixed(2)}`;
  }

  if (typeof item.amount?.cents === "number") {
    return `$${(item.amount.cents / 100).toFixed(2)}`;
  }

  return undefined;
}

function getActivityTone(item: ActivityItem): HomeConversionPreview["tone"] {
  const status = `${item.displayStatus ?? item.status ?? ""}`.toLowerCase();

  if (status.includes("complete") || status.includes("success")) return "success";
  if (status.includes("fail") || status.includes("error")) return "error";
  if (status.includes("pending")) return "pending";
  if (status.includes("process") || status.includes("convert")) return "processing";
  if (status.includes("pause") || status.includes("review")) return "warning";

  return "neutral";
}

function mapActivityPreview(item: ActivityItem): HomeConversionPreview {
  const tone = getActivityTone(item);
  const statusLabel = item.displayStatus ?? item.status ?? "Updated";

  return {
    id: getActivityId(item),
    title: item.title ?? item.type ?? "Conversion",
    subtitle: item.displaySubtitle ?? item.subtitle,
    amountLabel: formatActivityAmount(item),
    statusLabel,
    tone,
    timestampLabel: item.updatedAt ?? item.createdAt,
  };
}

export function createHomeModel({
  wallet,
  activity,
  banks,
  token,
  userId,
  kycStatus,
  apiBaseUrl,
  loadError,
  loading,
  signingOut,
}: HomeModelInput): HomeModel {
  const previews = activity.map(mapActivityPreview);

  const inProgressConversion =
    previews.find((preview) => ["processing", "pending", "warning"].includes(preview.tone)) ?? null;

  const recentConversion =
    previews.find((preview) => preview.tone === "success") ?? previews[0] ?? null;

  return {
    greeting: {
      eyebrow: "Welcome back",
      title: getDisplayName(userId),
      subtitle: "Convert gift card value into XRP.",
      avatarLabel: getAvatarLabel(userId),
    },
    balance: {
      label: "XRP Wallet",
      fiatValue: formatUsdFromXrp(wallet),
      cryptoValue: formatXrp(wallet?.xrp ?? null),
      subtitle: formatDrops(wallet?.xrpDrops),
      trendLabel: "Available balance",
    },
    primaryAction: {
      key: "addCard",
      label: "Convert a Gift Card",
      description: "Add a card to get a quote and continue to XRP.",
    },
    quickActions: [
      {
        key: "cards",
        label: "Cards",
        description: "Manage saved cards.",
      },
      {
        key: "wallet",
        label: "Wallet",
        description: "Review XRP balance.",
      },
    ],
    recentConversion,
    inProgressConversion,
    activityCount: activity.length,
    activityPreviewTitle: "Recent Activity",
    activityPreviewSubtitle:
      activity.length > 0 ? `${activity.length} conversion updates` : "No conversion activity yet",
    emptyActivity: {
      title: "No activity yet",
      description: "Your conversions and payout updates will appear here.",
    },
    devStatus: [
      {
        label: "API",
        value: apiBaseUrl,
      },
      {
        label: "Authenticated",
        value: token ? "Yes" : "No",
      },
      {
        label: "User ID",
        value: userId ?? "—",
      },
      {
        label: "KYC Status",
        value: kycStatus ?? "—",
      },
      {
        label: "Linked Banks",
        value: String(banks.length),
      },
      {
        label: "Activity Items",
        value: String(activity.length),
      },
    ],
    loadError,
    loading,
    signingOut,
  };
}
