import {
  buildProgressSteps,
  getProgressEta,
  getProgressHeadline,
  getProgressPercent,
  getProgressTone,
  requiresUserAction,
  type ProgressStep,
  type ProgressTone,
} from "@/src/features/conversions";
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
  percent: number;
  tone: ProgressTone;
  eta: string | null;
  requiresAction: boolean;
  error?: string | null;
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
  steps: ProgressStep[];
  summaryRows: ConversionDetailSummaryRow[];
  payoutRows: ConversionDetailSummaryRow[];
  mostRecentEvent: ConversionTimelineItem | null;
  timeline: ConversionTimelineItem[];
  sections: {
    stepsTitle: string;
    stepsDescription: string;
    summaryTitle: string;
    payoutTitle: string;
    updatesTitle: string;
    updatesDescription: string;
  };
  actions: {
    primaryLabel: string;
    secondaryLabel: string;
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
  const hasRenderableConversion = Boolean(conversionId && conversion);

  const banners: ConversionDetailBanner[] = [];

  if (showStartedBanner) {
    banners.push({
      title: "Conversion started",
      message:
        "Your quote was accepted and processing has begun. You can follow each step below in real time.",
      tone: "success",
    });
  }

  if (showBankLinkedBanner) {
    banners.push({
      title: "Bank linked and payout resumed",
      message: "Your bank account is attached and the payout flow has continued automatically.",
      tone: "success",
    });
  }

  if (requiresAction) {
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
  }

  const headline = getProgressHeadline(conversion, timeline);
  const percent = getProgressPercent(conversion);
  const eta = getProgressEta(conversion, timeline);

  return {
    title: "Conversion",
    subtitle: conversion?.displaySubtitle ?? "Track this conversion from gift card to XRP payout.",
    banners,
    stateCard,
    hero: stateCard
      ? null
      : {
          loading,
          conversion,
          headline,
          percent,
          tone: getProgressTone(conversion, timeline),
          eta,
          requiresAction,
          error,
        },
    steps,
    summaryRows: [
      {
        label: "Gift card amount",
        value: formatMoney(conversion?.sourceAmount?.cents, conversion?.sourceAmount?.currency),
        helper: "Original card balance submitted.",
      },
      {
        label: "Processing fee",
        value: formatMoney(conversion?.fees?.cents, conversion?.fees?.currency),
        helper: "Provider and platform processing.",
      },
      {
        label: "Net value",
        value: formatMoney(conversion?.netAmount?.cents, conversion?.netAmount?.currency),
        helper: "Estimated value after fees.",
      },
      {
        label: "XRP amount",
        value: formatXrp(conversion?.xrpAmount),
        helper: "Estimated XRP credited through this flow.",
      },
    ],
    payoutRows: [
      {
        label: "Status",
        value: conversion?.displayStatus ?? headline,
        helper: conversion?.currentStage ?? conversion?.status ?? "Waiting for status.",
      },
      {
        label: "ETA",
        value: eta ?? "—",
        helper: "Estimated completion window.",
      },
      {
        label: "Latest update",
        value: eventLabel(mostRecentEvent),
        helper: eventMessage(mostRecentEvent),
      },
    ],
    mostRecentEvent,
    timeline,
    sections: {
      stepsTitle: "Processing steps",
      stepsDescription:
        "Each step updates as Deem moves the balance through conversion and payout.",
      summaryTitle: "Conversion summary",
      payoutTitle: "Payout status",
      updatesTitle: "Updates",
      updatesDescription:
        "Key milestones are grouped for quick review. Raw backend events are still available inside each update.",
    },
    actions: {
      primaryLabel:
        isTerminal && !isFailed ? "View Receipt" : requiresAction ? "Link Bank" : "Refresh",
      secondaryLabel: "Start Another",
      canShowReceipt: !loading && isTerminal && !isFailed,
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
