import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";

export type ReceiptBannerTone = "success" | "warning" | "error" | "info";

export type ReceiptBanner = {
  title: string;
  message: string;
  tone: ReceiptBannerTone;
};

export type ReceiptStateCard = {
  title: string;
  message: string;
  tone: "neutral" | "good" | "warn" | "bad" | "processing";
  primaryLabel?: string;
  secondaryLabel?: string;
};

export type ReceiptRow = {
  label: string;
  value: string;
  helper?: string;
};

export type ReceiptModelInput = {
  conversionId: string;
  conversion: ConversionDto | null | undefined;
  timeline: ConversionTimelineItem[];
  loading: boolean;
  error?: string | null;
  receiptCopied: boolean;
};

export type ReceiptModel = {
  title: string;
  subtitle: string;
  banners: ReceiptBanner[];
  stateCard: ReceiptStateCard | null;
  hero: {
    loading: boolean;
    title: string;
    value: string;
    subtitle: string;
  } | null;
  rows: ReceiptRow[];
  metadataRows: ReceiptRow[];
  timelineRows: ReceiptRow[];
  actions: {
    shareLabel: string;
    downloadLabel: string;
    statusLabel: string;
    startAnotherLabel: string;
    homeLabel: string;
  };
  summary: {
    loading: boolean;
    conversion: ConversionDto | null | undefined;
    bankLabel: string | null;
    error?: string | null;
    receiptCopied: boolean;
  } | null;
  flags: {
    isSuccessfulTerminal: boolean;
  };
};

export function findBankLabelFromTimeline(timeline: ConversionTimelineItem[]) {
  const bankEvent = [...timeline].reverse().find((event) => event?.kind === "bank");

  if (!bankEvent) return null;
  if (bankEvent.displayLabel) return bankEvent.displayLabel;
  if (bankEvent.bankLabel) return bankEvent.bankLabel;
  if (bankEvent.masked) return `•••• ${bankEvent.masked}`;

  return "Linked bank account";
}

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

function eventTitle(event: ConversionTimelineItem) {
  return event.title ?? event.displayLabel ?? event.type ?? event.kind ?? "Timeline update";
}

function eventSubtitle(event: ConversionTimelineItem) {
  return event.message ?? event.reason ?? event.error ?? event.at ?? "Conversion update recorded.";
}

export function createReceiptModel({
  conversionId,
  conversion,
  timeline,
  loading,
  error,
  receiptCopied,
}: ReceiptModelInput): ReceiptModel {
  const bankLabel = findBankLabelFromTimeline(timeline);

  const isSuccessfulTerminal =
    Boolean(conversion?.isTerminal) &&
    !conversion?.failureReason &&
    conversion?.status !== "FAILED";

  let stateCard: ReceiptStateCard | null = null;

  if (!conversionId) {
    stateCard = {
      title: "Missing receipt",
      message: "We couldn’t find a conversion ID for this receipt.",
      tone: "warn",
      primaryLabel: "Go home",
    };
  } else if (!loading && error && !conversion) {
    stateCard = {
      title: "Unable to load receipt",
      message: error,
      tone: "bad",
      primaryLabel: "Try again",
      secondaryLabel: "Go home",
    };
  } else if (!loading && !conversion) {
    stateCard = {
      title: "Receipt unavailable",
      message: "This receipt could not be found or is no longer available.",
      tone: "warn",
      primaryLabel: "Go home",
    };
  }

  const banners: ReceiptBanner[] = [];

  if (isSuccessfulTerminal) {
    banners.push({
      title: "Conversion complete",
      message: "Your gift card conversion completed successfully.",
      tone: "success",
    });
  }

  const visibleTimeline = [...timeline].slice(-3).reverse();

  return {
    title: "Receipt",
    subtitle: isSuccessfulTerminal
      ? "Your conversion has finished processing."
      : "Here is the latest available summary for this conversion.",
    banners,
    stateCard,
    hero: stateCard
      ? null
      : {
          loading,
          title: isSuccessfulTerminal ? "XRP received" : "Receipt summary",
          value: formatXrp(conversion?.xrpAmount),
          subtitle: conversion?.displayStatus ?? "Conversion details",
        },
    rows: [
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
        label: "Destination",
        value: bankLabel ?? "XRP wallet",
        helper: bankLabel ? "Linked payout destination." : "Wallet credit destination.",
      },
    ],
    metadataRows: [
      {
        label: "Conversion ID",
        value: conversion?.id ?? (conversionId || "—"),
      },
      {
        label: "Status",
        value: conversion?.displayStatus ?? conversion?.status ?? "—",
      },
      {
        label: "Completed",
        value: conversion?.updatedAt ?? "—",
      },
    ],
    timelineRows: visibleTimeline.map((event) => ({
      label: eventTitle(event),
      value: event.at ?? event.to ?? event.step ?? "Recorded",
      helper: eventSubtitle(event),
    })),
    actions: {
      shareLabel: receiptCopied ? "Receipt shared" : "Share Receipt",
      downloadLabel: "Download PDF",
      statusLabel: "View Status",
      startAnotherLabel: "Start Another",
      homeLabel: "Home",
    },
    summary: stateCard
      ? null
      : {
          loading,
          conversion,
          bankLabel,
          error,
          receiptCopied,
        },
    flags: {
      isSuccessfulTerminal,
    },
  };
}
