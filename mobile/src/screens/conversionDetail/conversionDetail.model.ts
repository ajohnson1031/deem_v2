import { buildProgressSteps, type ProgressStep } from "@/src/features/conversions/progress";
import { getProgressEta, requiresUserAction } from "@/src/features/conversions/progressEta";
import {
  getProgressHeadline,
  getProgressPercent,
  getProgressTone,
  type ProgressTone,
} from "@/src/features/conversions/progressMetrics";
import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";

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
};

export type ConversionDetailModelInput = {
  conversionId: string;
  conversion: ConversionDto | null | undefined;
  timeline: ConversionTimelineItem[];
  loading: boolean;
  error?: string | null;
  showStartedBanner: boolean;
  showBankLinkedBanner: boolean;
};

export type ConversionDetailModel = {
  title: string;
  subtitle: string;
  banners: ConversionDetailBanner[];
  stateCard: ConversionDetailStateCard | null;
  hero: ConversionDetailHero | null;
  complete: ConversionDetailComplete | null;
  steps: ProgressStep[];
  summaryRows: ConversionDetailSummaryRow[];
  payoutRows: ConversionDetailSummaryRow[];
  receiptRows: ConversionDetailSummaryRow[];
  mostRecentEvent: ConversionTimelineItem | null;
  timeline: ConversionTimelineItem[];
  sections: {
    stepsTitle: string;
    summaryTitle: string;
    payoutTitle: string;
    receiptTitle: string;
    updatesTitle: string;
  };
  actions: {
    primaryLabel: string;
    secondaryLabel: string;
    tertiaryLabel: string;
    canShowReceipt: boolean;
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

function eventLabel(event: ConversionTimelineItem | null) {
  if (!event) return "No updates yet";

  return event.title ?? event.displayLabel ?? event.type ?? event.kind ?? "Latest update";
}

function eventMessage(event: ConversionTimelineItem | null) {
  if (!event) return "Updates will appear here as processing continues.";

  return event.message ?? event.reason ?? event.error ?? event.at ?? "Conversion timeline updated.";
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
    steps,
    summaryRows: [
      {
        label: "Gift Card Value",
        value: formatMoney(conversion?.sourceAmount?.cents, conversion?.sourceAmount?.currency),
      },
      {
        label: "Fees",
        value: formatMoney(conversion?.fees?.cents, conversion?.fees?.currency),
      },
      {
        label: "Net Amount",
        value: formatMoney(conversion?.netAmount?.cents, conversion?.netAmount?.currency),
      },
      {
        label: "XRP Received",
        value: formatXrp(conversion?.xrpAmount),
      },
    ],
    payoutRows: [
      {
        label: "Status",
        value: conversion?.displayStatus ?? headline,
      },
      {
        label: "ETA",
        value: eta ?? "3–5 minutes",
      },
      {
        label: "Latest Update",
        value: eventLabel(mostRecentEvent),
        helper: eventMessage(mostRecentEvent),
      },
    ],
    receiptRows: [
      {
        label: "Conversion ID",
        value: (conversion?.id ?? conversionId) || "—",
      },
      {
        label: "Stage",
        value: conversion?.currentStage ?? conversion?.status ?? "—",
      },
      {
        label: "Receipt",
        value: isComplete ? "Available" : "Pending",
      },
    ],
    mostRecentEvent,
    timeline,
    sections: {
      stepsTitle: "Checklist",
      summaryTitle: "Conversion Summary",
      payoutTitle: "Status Details",
      receiptTitle: "Receipt Details",
      updatesTitle: "Timeline",
    },
    actions: {
      primaryLabel: isComplete ? "View Receipt" : requiresAction ? "Link Bank" : "Refresh",
      secondaryLabel: "Back to Home",
      tertiaryLabel: "Start Another",
      canShowReceipt: !loading && isComplete,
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
