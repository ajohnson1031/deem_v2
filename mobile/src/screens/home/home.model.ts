import type { ConversionPillTone } from "@/src/features/conversions";
import type { ActivityItem, BankAccountDto, WalletDto } from "@/src/lib/contracts";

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

export type HomeConversionTone =
  "success" | "processing" | "pending" | "action" | "error" | "neutral";

export type HomeConversionPreview = {
  id?: string;
  provider: string | null;
  last4: string | null;
  amountLabel: string | null;
  tone: HomeConversionTone;
  pillLabel: string;
  pillTone: ConversionPillTone;
  percent: number | null;
  etaLabel: string | null;
  nextAction?: "LINK_BANK" | null;
  failureReason?: string | null;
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
    hasFundedBalance: boolean;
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

function formatXrpAmount(wallet: WalletDto | null) {
  const rawXrp = normalizeXrp(wallet);

  if (typeof rawXrp !== "number" || rawXrp <= 0) {
    return "0.00 XRP";
  }

  return `${rawXrp.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  })} XRP`;
}

function formatUsdFromXrp(wallet: WalletDto | null) {
  const rawXrp = normalizeXrp(wallet);

  if (typeof rawXrp !== "number" || rawXrp <= 0) {
    return "$0.00";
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

function startOfLocalDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatSectionTimestamp(iso: string | undefined, now = new Date()) {
  if (!iso) return null;

  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return null;

  const dayDiff = Math.round(
    (startOfLocalDay(date).getTime() - startOfLocalDay(now).getTime()) / 86_400_000,
  );

  const dayLabel =
    dayDiff === 0
      ? "Today"
      : dayDiff === -1
        ? "Yesterday"
        : date.toLocaleDateString(undefined, { month: "short", day: "numeric" });

  const timeLabel = date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

  return `${dayLabel}, ${timeLabel}`;
}

function formatConversionAmountLabel(item: ActivityItem) {
  const dollarCents = item.sourceAmount?.cents ?? item.amount?.cents;
  const dollarLabel = typeof dollarCents === "number" ? `$${(dollarCents / 100).toFixed(2)}` : null;

  const xrpLabel =
    typeof item.xrpAmount === "number" && item.xrpAmount > 0
      ? `${item.xrpAmount.toFixed(1)} XRP`
      : null;

  if (dollarLabel && xrpLabel) return `${dollarLabel} → ${xrpLabel}`;

  return dollarLabel;
}

function getConversionTone(item: ActivityItem): HomeConversionTone {
  const status = `${item.displayStatus ?? item.status ?? ""}`.toLowerCase();

  // Checked before the generic status-text scan: this is an explicit, unambiguous
  // signal from the backend, whereas "waiting for bank account" style copy doesn't
  // contain any of the generic keywords below and would otherwise fall through to
  // "neutral" and silently disappear from the Home screen.
  if (item.nextAction === "LINK_BANK") return "action";

  if (status.includes("fail") || status.includes("error")) return "error";
  if (status.includes("complete") || status.includes("success")) return "success";
  if (status.includes("pending")) return "pending";
  if (status.includes("process") || status.includes("convert")) return "processing";
  if (status.includes("pause") || status.includes("review")) return "pending";

  return "neutral";
}

function getPillCopy(tone: HomeConversionTone): { label: string; pillTone: ConversionPillTone } {
  if (tone === "action") return { label: "Action needed", pillTone: "action" };
  if (tone === "error") return { label: "Needs attention", pillTone: "attention" };
  if (tone === "processing") return { label: "Processing", pillTone: "processing" };
  if (tone === "pending") return { label: "Pending", pillTone: "pending" };

  return { label: "Completed", pillTone: "success" };
}

function formatEta(item: ActivityItem) {
  const minutes = item.estimatedCompletionMinutes;

  if (typeof minutes !== "number" || minutes <= 0) return null;

  return `ETA: ${minutes} min`;
}

function getFailureHint(item: ActivityItem, tone: HomeConversionTone) {
  if (tone === "error") {
    return item.failureReason ?? "This conversion needs your attention.";
  }

  if (tone === "action") {
    return "Link a bank account to continue";
  }

  return null;
}

function mapConversionPreview(item: ActivityItem, now: Date): HomeConversionPreview {
  const tone = getConversionTone(item);
  const { label, pillTone } = getPillCopy(tone);
  const percent =
    typeof item.processingPercent === "number"
      ? item.processingPercent
      : typeof item.percentComplete === "number"
        ? item.percentComplete
        : null;

  return {
    id: getActivityId(item),
    provider: item.giftCard?.brand ?? null,
    last4: item.giftCard?.last4 ?? null,
    amountLabel: formatConversionAmountLabel(item),
    tone,
    pillLabel: label,
    pillTone,
    percent,
    etaLabel: formatEta(item),
    nextAction: item.nextAction ?? null,
    failureReason: getFailureHint(item, tone),
    timestampLabel: formatSectionTimestamp(item.updatedAt ?? item.createdAt, now) ?? undefined,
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
  const referenceNow = now ?? new Date();
  const previews = activity.map((item) => mapConversionPreview(item, referenceNow));

  const inProgressConversion =
    previews.find((preview) =>
      ["processing", "pending", "action", "error"].includes(preview.tone),
    ) ?? null;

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
      hasFundedBalance: hasFundedWallet(wallet),
    },
    quickActions: [
      {
        key: "addCard",
        label: "Add Card",
        description: "Register a new gift card.",
      },
      {
        key: "withdraw",
        label: "Withdraw",
        description: "Move XRP value to cash.",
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
