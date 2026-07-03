import { formatXrp } from "@/src/features/activity";
import type { ActivityItem, BankAccountDto, WalletDto } from "@/src/lib/contracts";

export type HomeQuickActionKey = "addCard" | "refresh" | "admin" | "signOut";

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
  wallet: {
    title: string;
    fiatValue: string;
    cryptoValue: string;
    subtitle: string;
    trendLabel: string;
  };
  quickActions: HomeQuickAction[];
  recentConversion: HomeConversionPreview | null;
  inProgressConversion: HomeConversionPreview | null;
  activityCount: number;
  devStatus: HomeSummaryItem[];
  loadError?: string | null;
  loading: boolean;
  signingOut: boolean;
};

function formatDrops(drops?: number) {
  if (typeof drops !== "number") return "Drops unavailable";

  return `${drops.toLocaleString()} drops`;
}

function getActivityId(item: ActivityItem) {
  return item.conversionId ?? item.id;
}

function formatActivityAmount(item: ActivityItem) {
  if (typeof item.xrpAmount === "number") {
    return `${item.xrpAmount.toLocaleString(undefined, {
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
  const title = item.title ?? item.type ?? "Conversion";
  const statusLabel = item.displayStatus ?? item.status ?? "Updated";

  return {
    id: getActivityId(item),
    title,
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
    wallet: {
      title: "Wallet balance",
      fiatValue: "$382.44",
      cryptoValue: formatXrp(wallet?.xrp ?? null),
      subtitle: formatDrops(wallet?.xrpDrops),
      trendLabel: "XRP balance",
    },
    quickActions: [
      {
        key: "addCard",
        label: "Add Card",
        description: "Register a new gift card.",
      },
      {
        key: "refresh",
        label: "Refresh",
        description: "Sync wallet and activity.",
      },
    ],
    recentConversion,
    inProgressConversion,
    activityCount: activity.length,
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
