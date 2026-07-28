import { buildProgressSteps, type ProgressStep } from "@/src/features/conversions/progress";
import { getProgressEta, requiresUserAction } from "@/src/features/conversions/progressEta";
import {
  getProgressHeadline,
  getProgressPercent,
  getProgressTone,
  type ProgressTone,
} from "@/src/features/conversions/progressMetrics";
import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";

export type ReceiptShareStatus = "idle" | "sharing" | "shared" | "copied";

export function findBankLabelFromTimeline(timeline: ConversionTimelineItem[]) {
  const bankEvent = [...timeline].reverse().find((event) => event?.kind === "bank");

  if (!bankEvent) return null;
  if (bankEvent.displayLabel) return bankEvent.displayLabel;
  if (bankEvent.bankLabel) return bankEvent.bankLabel;
  if (bankEvent.masked) return `•••• ${bankEvent.masked}`;

  return "Linked bank account";
}

export type ConversionDetailBannerTone = "success" | "warning" | "error" | "info";

export type ConversionDetailBanner = {
  title: string;
  message: string;
  tone: ConversionDetailBannerTone;
};

export type ConversionDetailStateCard = {
  title: string;
  message: string;
  tone: "neutral" | "good" | "warn" | "bad" | "processing";
  primaryLabel?: string;
  secondaryLabel?: string;
};

export type ConversionDetailHero = {
  loading: boolean;
  conversion: ConversionDto | null | undefined;
  headline: string;
  description: string;
  percent: number;
  tone: ProgressTone;
  eta: string | null;
  requiresAction: boolean;
  error?: string | null;
};

export type ConversionDetailComplete = {
  title: string;
  subtitle: string;
  xrpValue: string;
  amountLabel: string;
  receiptStatusLabel: string;
  receiptDescription: string;
};

export type ConversionDetailSummaryRow = {
  label: string;
  value: string;
  helper?: string;
  emphasis?: boolean;
};

export type ConversionDetailProvider = {
  brand: string | null;
  last4: string | null;
};

export type ConversionDetailModelInput = {
  conversionId: string;
  conversion: ConversionDto | null | undefined;
  timeline: ConversionTimelineItem[];
  loading: boolean;
  error?: string | null;
  showStartedBanner: boolean;
  showBankLinkedBanner: boolean;
  receiptShareStatus?: ReceiptShareStatus;
};

export type ConversionDetailModel = {
  title: string;
  subtitle: string;
  banners: ConversionDetailBanner[];
  stateCard: ConversionDetailStateCard | null;
  hero: ConversionDetailHero | null;
  complete: ConversionDetailComplete | null;
  // Not currently populated by the /conversions/:id/timeline backend response
  // (see the note on ActivityGiftCardDto in lib/contracts.ts) — will be null
  // in practice until that endpoint starts returning giftCard data. The
  // ProviderMark renders its generic initial-letter fallback in that case
  // rather than a fabricated Visa/Amazon mark.
  provider: ConversionDetailProvider;
  heroSecondLine: string | null;
  failureReason: string | null;
  steps: ProgressStep[];
  summaryRows: ConversionDetailSummaryRow[];
  mostRecentEvent: ConversionTimelineItem | null;
  timeline: ConversionTimelineItem[];
  sections: {
    stepsTitle: string;
    summaryTitle: string;
    updatesTitle: string;
  };
  actions: {
    primaryLabel: string;
    secondaryLabel: string;
    tertiaryLabel: string;
    canShareReceipt: boolean;
    isSharingReceipt: boolean;
    canLinkBank: boolean;
  };
  flags: {
    hasRenderableConversion: boolean;
    isFailed: boolean;
    isTerminal: boolean;
    requiresAction: boolean;
  };
};

function formatMoney(cents?: number | null, currency = "USD") {
  if (typeof cents !== "number") return "—";

  if (currency === "USD") return `$${(cents / 100).toFixed(2)}`;

  return `${(cents / 100).toFixed(2)} ${currency}`;
}

function formatXrp(value?: number | null) {
  if (typeof value !== "number") return "— XRP";

  return `${value.toLocaleString(undefined, {
    maximumFractionDigits: 6,
  })} XRP`;
}

function formatExchangeRate(sourceCents?: number | null, xrpAmount?: number | null) {
  if (typeof sourceCents !== "number" || typeof xrpAmount !== "number" || xrpAmount <= 0) {
    return "—";
  }

  return `1 XRP = $${(sourceCents / 100 / xrpAmount).toFixed(4)}`;
}

function formatHeroTimestamp(iso?: string | null) {
  if (!iso) return null;

  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return null;

  const dayLabel = date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const timeLabel = date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

  return `${dayLabel}, ${timeLabel}`;
}

function formatHeroAmountLine(conversion: ConversionDto | null | undefined) {
  const dollarCents = conversion?.sourceAmount?.cents;
  const dollarLabel = typeof dollarCents === "number" ? `$${(dollarCents / 100).toFixed(2)}` : null;

  const xrpLabel =
    typeof conversion?.xrpAmount === "number" && conversion.xrpAmount > 0
      ? `${conversion.xrpAmount.toFixed(1)} XRP`
      : null;

  if (dollarLabel && xrpLabel) return `${dollarLabel} → ${xrpLabel}`;

  return dollarLabel;
}

function getProcessingSubtitle({
  requiresAction,
  loading,
}: {
  requiresAction: boolean;
  loading: boolean;
}) {
  if (loading) return "Loading the latest conversion status.";
  if (requiresAction) return "One step needs your attention before payout can continue.";

  return "Your conversion is in progress. You can leave this screen and return anytime.";
}

function getHeroDescription({
  requiresAction,
  headline,
}: {
  requiresAction: boolean;
  headline: string;
}) {
  if (requiresAction) return "Link a bank account so Deem can continue payout.";

  if (headline.toLowerCase().includes("xrp")) {
    return "Deem is converting the secured card value into XRP.";
  }

  return "Deem is moving your conversion through the secure processing steps.";
}

function getShareLabel(receiptShareStatus: ReceiptShareStatus) {
  if (receiptShareStatus === "sharing") return "Preparing Receipt...";
  if (receiptShareStatus === "shared") return "Receipt Shared";
  if (receiptShareStatus === "copied") return "Receipt Copied";

  return "Share Receipt";
}

function getFailureMessage(conversion: ConversionDto | null | undefined) {
  return (
    conversion?.failureReason ??
    conversion?.displaySubtitle ??
    "This conversion did not complete. Review the details or try again."
  );
}

export function createConversionDetailModel({
  conversionId,
  conversion,
  timeline,
  loading,
  error,
  showStartedBanner,
  showBankLinkedBanner,
  receiptShareStatus = "idle",
}: ConversionDetailModelInput): ConversionDetailModel {
  const steps = buildProgressSteps(conversion, timeline);
  const mostRecentEvent = timeline.length ? timeline[timeline.length - 1] : null;
  const requiresAction = requiresUserAction(conversion, timeline);

  const isFailed = Boolean(conversion?.failureReason) || conversion?.status === "FAILED";
  const isTerminal = Boolean(conversion?.isTerminal);
  const isComplete = isTerminal && !isFailed;
  const hasRenderableConversion = Boolean(conversionId && conversion);

  const banners: ConversionDetailBanner[] = [];

  if (showStartedBanner && !isComplete && !isFailed) {
    banners.push({
      title: "Conversion started",
      message: "Your quote was accepted. We’re processing the card value now.",
      tone: "success",
    });
  }

  if (showBankLinkedBanner && !isComplete && !isFailed) {
    banners.push({
      title: "Bank linked",
      message: "Your payout account is attached and ready.",
      tone: "success",
    });
  }

  if (requiresAction && !isFailed) {
    banners.push({
      title: "Action needed",
      message: "Link a bank account to continue the payout flow.",
      tone: "warning",
    });
  }

  let stateCard: ConversionDetailStateCard | null = null;

  if (!conversionId) {
    stateCard = {
      title: "Missing conversion",
      message: "We couldn’t find a conversion ID for this screen.",
      tone: "warn",
      primaryLabel: "Go home",
    };
  } else if (!loading && error && !conversion) {
    stateCard = {
      title: "Unable to load conversion",
      message: error,
      tone: "bad",
      primaryLabel: "Try again",
      secondaryLabel: "Go home",
    };
  } else if (!loading && !conversion) {
    stateCard = {
      title: "Conversion unavailable",
      message: "This conversion could not be found or is no longer available.",
      tone: "warn",
      primaryLabel: "Go home",
    };
  } else if (!loading && isFailed) {
    stateCard = {
      title: "Conversion failed",
      message: getFailureMessage(conversion),
      tone: "bad",
      primaryLabel: "Try again",
      secondaryLabel: "Back to Home",
    };
  }

  const headline = getProgressHeadline(conversion, timeline);
  const percent = getProgressPercent(conversion);
  const eta = getProgressEta(conversion, timeline);

  return {
    title: isFailed ? "Conversion Failed" : isComplete ? "Conversion Complete" : "Processing",
    subtitle: isFailed
      ? "This conversion could not be completed."
      : isComplete
        ? "Your conversion finished successfully."
        : getProcessingSubtitle({ requiresAction, loading }),
    banners,
    stateCard,
    hero:
      stateCard || isComplete
        ? null
        : {
            loading,
            conversion,
            headline,
            description: getHeroDescription({ requiresAction, headline }),
            percent,
            tone: getProgressTone(conversion, timeline),
            eta,
            requiresAction,
            error,
          },
    complete:
      !stateCard && isComplete
        ? {
            title: "Completed",
            subtitle: "XRP received. Your receipt is ready.",
            xrpValue: formatXrp(conversion?.xrpAmount),
            amountLabel: formatMoney(conversion?.netAmount?.cents, conversion?.netAmount?.currency),
            receiptStatusLabel: "Receipt ready",
            receiptDescription:
              "View the receipt for transaction ID, date, source, destination, and final amount.",
          }
        : null,
    provider: {
      brand: conversion?.giftCard?.brand ?? null,
      last4: conversion?.giftCard?.last4 ?? null,
    },
    heroSecondLine: isComplete
      ? formatHeroTimestamp(conversion?.updatedAt ?? conversion?.createdAt)
      : formatHeroAmountLine(conversion),
    failureReason: conversion?.failureReason ?? null,
    steps,
    summaryRows: [
      {
        label: "You Paid",
        value: formatMoney(conversion?.sourceAmount?.cents, conversion?.sourceAmount?.currency),
      },
      {
        label: "Exchange Rate",
        value: formatExchangeRate(conversion?.sourceAmount?.cents, conversion?.xrpAmount),
      },
      {
        label: "Fee",
        value: formatMoney(conversion?.fees?.cents, conversion?.fees?.currency),
      },
      {
        label: "You Received",
        value: formatXrp(conversion?.xrpAmount),
        emphasis: true,
      },
    ],
    mostRecentEvent,
    timeline,
    sections: {
      stepsTitle: "Checklist",
      summaryTitle: "Summary",
      updatesTitle: "Timeline",
    },
    actions: {
      primaryLabel: isComplete
        ? getShareLabel(receiptShareStatus)
        : requiresAction
          ? "Link Bank"
          : "Refresh",
      secondaryLabel: "Back to Home",
      tertiaryLabel: "Start Another",
      canShareReceipt: !loading && isComplete && receiptShareStatus !== "sharing",
      isSharingReceipt: receiptShareStatus === "sharing",
      canLinkBank: requiresAction,
    },
    flags: {
      hasRenderableConversion,
      isFailed,
      isTerminal,
      requiresAction,
    },
  };
}
