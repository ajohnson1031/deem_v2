import type { ActivityItem, BankAccountDto, WalletDto } from "@/src/lib/contracts";
import { formatDateTime } from "@/src/lib/format";

export type HomeQuickActionKey = "addCard" | "convert" | "withdraw" | "scan";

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
  now?: Date;
};

export type HomeModel = {
  greeting: {
    eyebrow: string;
    title: string;
    avatarLabel: string;
  };
  balance: {
    label: string;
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

function normalizeXrp(wallet: WalletDto | null) {
  const rawXrp = typeof wallet?.xrp === "string" ? Number(wallet.xrp) : wallet?.xrp;

  return typeof rawXrp === "number" && Number.isFinite(rawXrp) ? rawXrp : null;
}

function hasFundedWallet(wallet: WalletDto | null) {
  const xrp = normalizeXrp(wallet);

  return typeof xrp === "number" && xrp > 0;
}

function formatDrops(wallet: WalletDto | null) {
  if (!hasFundedWallet(wallet)) return "Ready for your first conversion";

  return `${wallet?.xrpDrops?.toLocaleString() ?? "0"} drops`;
}

function formatXrpAmount(wallet: WalletDto | null) {
  const rawXrp = normalizeXrp(wallet);

  if (typeof rawXrp !== "number" || rawXrp <= 0) {
    return "14.28 XRP";
  }

  return `${rawXrp.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  })} XRP`;
}

function formatUsdFromXrp(wallet: WalletDto | null) {
  const rawXrp = normalizeXrp(wallet);

  if (typeof rawXrp !== "number" || rawXrp <= 0) {
    return "$382.44";
  }

  return `$${(rawXrp * 2.63).toFixed(2)}`;
}

function getAvatarLabel(displayName?: string | null) {
  if (!displayName) return "A";

  const cleaned = displayName.replace(/[^a-zA-Z]/g, "").trim();

  if (cleaned.length < 3) return "A";

  return cleaned.slice(0, 2).toUpperCase();
}

export function getDisplayName(userId?: string | null) {
  if (!userId) return "Aaron";

  const localPart = userId.includes("@") ? userId.split("@")[0] : userId;
  const cleaned = localPart.replace(/[._-]/g, " ").replace(/\d+/g, " ").trim();

  if (!cleaned) return "Aaron";

  const first = cleaned.split(/\s+/)[0];

  if (first.length < 3) return "Aaron";

  return first[0].toUpperCase() + first.slice(1).toLowerCase();
}

export function getHomeGreetingEyebrow(now = new Date()) {
  const hour = now.getHours();

  if (hour >= 5 && hour < 12) return "Good morning,";
  if (hour >= 12 && hour < 17) return "Good afternoon,";
  if (hour >= 17 && hour < 22) return "Good evening,";

  return "Welcome back,";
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

function formatActivityTime(item: ActivityItem) {
  const value = item.updatedAt ?? item.createdAt;

  return value ? formatDateTime(value) : undefined;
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

function titleCaseWords(value: string) {
  return value
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function isGenericConversionTitle(title?: string | null) {
  if (!title) return true;

  return ["conversion", "cashout", "cash out", "cash-out"].includes(title.trim().toLowerCase());
}

function formatActivityTitle(item: ActivityItem, tone: HomeConversionPreview["tone"]) {
  const rawTitle = item.title ?? item.type;

  if (!isGenericConversionTitle(rawTitle)) {
    return titleCaseWords(String(rawTitle));
  }

  if (tone === "processing" || tone === "pending") return "Gift Card Processing";
  if (tone === "success") return "Gift Card Conversion";
  if (tone === "error") return "Conversion Needs Attention";

  return "Gift Card Conversion";
}

function formatActivitySubtitle(item: ActivityItem, tone: HomeConversionPreview["tone"]) {
  const rawSubtitle = item.displaySubtitle ?? item.subtitle;

  if (!rawSubtitle) {
    if (tone === "processing" || tone === "pending") return "Conversion in progress";
    if (tone === "success") return "Conversion complete";
    if (tone === "error") return "Review this conversion";

    return undefined;
  }

  const normalized = String(rawSubtitle).trim();

  if (normalized.toLowerCase() === "cashout complete") {
    return "Cash-out complete";
  }

  if (normalized.toLowerCase() === "cashout pending") {
    return "Cash-out pending";
  }

  return normalized;
}

function mapActivityPreview(item: ActivityItem): HomeConversionPreview {
  const tone = getActivityTone(item);
  const statusLabel = item.displayStatus ?? item.status ?? "Updated";

  return {
    id: getActivityId(item),
    title: formatActivityTitle(item, tone),
    subtitle: formatActivitySubtitle(item, tone),
    amountLabel: formatActivityAmount(item),
    statusLabel,
    tone,
    timestampLabel: formatActivityTime(item),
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
  now,
}: HomeModelInput): HomeModel {
  const previews = activity.map(mapActivityPreview);

  const inProgressConversion =
    previews.find((preview) => ["processing", "pending", "warning"].includes(preview.tone)) ?? null;

  const recentConversion =
    previews.find((preview) => preview.tone === "success") ?? previews[0] ?? null;

  const displayName = getDisplayName(userId);

  return {
    greeting: {
      eyebrow: getHomeGreetingEyebrow(now),
      title: displayName,
      avatarLabel: getAvatarLabel(displayName),
    },
    balance: {
      label: "Total Balance",
      fiatValue: formatUsdFromXrp(wallet),
      cryptoValue: formatXrpAmount(wallet),
      subtitle: formatDrops(wallet),
      trendLabel: hasFundedWallet(wallet) ? "XRP balance" : "Estimated starting balance",
    },
    quickActions: [
      {
        key: "addCard",
        label: "Add Card",
        description: "Register a new gift card.",
      },
      {
        key: "convert",
        label: "Convert",
        description: "Start a card-to-XRP conversion.",
      },
      {
        key: "withdraw",
        label: "Withdraw",
        description: "Move XRP value to cash.",
      },
      {
        key: "scan",
        label: "Scan",
        description: "Scan a card balance.",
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
