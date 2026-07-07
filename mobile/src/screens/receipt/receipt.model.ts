import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";
import { formatDateTime } from "@/src/lib/format";

export type ReceiptBannerTone = "success" | "warning" | "error" | "info";
export type ReceiptShareStatus = "idle" | "sharing" | "shared" | "copied";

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
  receiptCopied?: boolean;
  receiptShareStatus?: ReceiptShareStatus;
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
    amountLabel: string;
    statusLabel: string;
  } | null;
  sections: {
    detailsTitle: string;
    detailsDescription: string;
  };
  detailsRows: ReceiptRow[];
  actions: {
    shareLabel: string;
    shareHint: string;
    doneLabel: string;
    statusLabel: string;
    startAnotherLabel: string;
  };
  summary: {
    loading: boolean;
    conversion: ConversionDto | null | undefined;
    bankLabel: string | null;
    error?: string | null;
    receiptCopied: boolean;
    receiptShareStatus: ReceiptShareStatus;
  } | null;
  flags: {
    isSuccessfulTerminal: boolean;
    receiptCopied: boolean;
    receiptShareStatus: ReceiptShareStatus;
    isSharingReceipt: boolean;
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

function getReceiptDate(conversion: ConversionDto | null | undefined) {
  return conversion?.completedAt ?? conversion?.updatedAt ?? conversion?.createdAt ?? null;
}

function normalizeShareStatus({
  receiptCopied,
  receiptShareStatus,
}: {
  receiptCopied?: boolean;
  receiptShareStatus?: ReceiptShareStatus;
}): ReceiptShareStatus {
  if (receiptShareStatus) return receiptShareStatus;

  return receiptCopied ? "copied" : "idle";
}

function getShareLabel(receiptShareStatus: ReceiptShareStatus) {
  if (receiptShareStatus === "sharing") return "Preparing Receipt...";
  if (receiptShareStatus === "shared") return "Receipt Shared";
  if (receiptShareStatus === "copied") return "Receipt Copied";

  return "Share Receipt";
}

function getShareHint(receiptShareStatus: ReceiptShareStatus) {
  if (receiptShareStatus === "sharing") return "Opening your share options.";
  if (receiptShareStatus === "shared") return "Your receipt is ready to send or save.";
  if (receiptShareStatus === "copied") {
    return "A polished receipt summary was copied to your clipboard.";
  }

  return "Share or save this receipt for your records.";
}

function getReceiptStateCard({
  conversionId,
  loading,
  error,
  hasConversion,
}: {
  conversionId: string;
  loading: boolean;
  error?: string | null;
  hasConversion: boolean;
}): ReceiptStateCard | null {
  if (!conversionId) {
    return {
      title: "Missing receipt",
      message:
        "We couldn’t find a conversion ID for this receipt. Return home and reopen the conversion from Activity.",
      tone: "warn",
      primaryLabel: "Go home",
    };
  }

  if (!loading && error && !hasConversion) {
    return {
      title: "Unable to load receipt",
      message: error || "We couldn’t load this receipt. Check your connection and try again.",
      tone: "bad",
      primaryLabel: "Try again",
      secondaryLabel: "Go home",
    };
  }

  if (!loading && !hasConversion) {
    return {
      title: "Receipt unavailable",
      message:
        "This receipt is not available yet. Return to status to check whether the conversion is still processing.",
      tone: "warn",
      primaryLabel: "Go home",
    };
  }

  return null;
}

export function createReceiptModel({
  conversionId,
  conversion,
  timeline,
  loading,
  error,
  receiptCopied,
  receiptShareStatus,
}: ReceiptModelInput): ReceiptModel {
  const bankLabel = findBankLabelFromTimeline(timeline);
  const normalizedShareStatus = normalizeShareStatus({ receiptCopied, receiptShareStatus });
  const hasSharedReceipt = normalizedShareStatus === "shared" || normalizedShareStatus === "copied";

  const isSuccessfulTerminal =
    Boolean(conversion?.isTerminal) &&
    !conversion?.failureReason &&
    conversion?.status !== "FAILED";

  const stateCard = getReceiptStateCard({
    conversionId,
    loading,
    error,
    hasConversion: Boolean(conversion),
  });

  const sourceAmount = formatMoney(
    conversion?.sourceAmount?.cents,
    conversion?.sourceAmount?.currency,
  );
  const netAmount = formatMoney(conversion?.netAmount?.cents, conversion?.netAmount?.currency);
  const xrpAmount = formatXrp(conversion?.xrpAmount);
  const receiptDate = formatDateTime(getReceiptDate(conversion));

  return {
    title: "Receipt",
    subtitle: isSuccessfulTerminal ? "Completed" : "Latest conversion receipt",
    banners: [],
    stateCard,
    hero: stateCard
      ? null
      : {
          loading,
          title: isSuccessfulTerminal ? "Completed" : "Receipt",
          value: xrpAmount,
          subtitle: "XRP received",
          amountLabel: netAmount,
          statusLabel: isSuccessfulTerminal ? "Completed" : "Latest",
        },
    sections: {
      detailsTitle: "Receipt Details",
      detailsDescription: "Use these details to identify this conversion later.",
    },
    detailsRows: [
      {
        label: "From",
        value: sourceAmount === "—" ? "Gift Card" : `Gift Card • ${sourceAmount}`,
      },
      {
        label: "To",
        value: bankLabel ?? "XRP Wallet",
      },
      {
        label: "Date",
        value: receiptDate,
      },
      {
        label: "Transaction ID",
        value: conversion?.id ?? (conversionId || "—"),
      },
    ],
    actions: {
      shareLabel: getShareLabel(normalizedShareStatus),
      shareHint: getShareHint(normalizedShareStatus),
      doneLabel: "Back to Home",
      statusLabel: "View Status",
      startAnotherLabel: "Start Another",
    },
    summary: stateCard
      ? null
      : {
          loading,
          conversion,
          bankLabel,
          error,
          receiptCopied: hasSharedReceipt,
          receiptShareStatus: normalizedShareStatus,
        },
    flags: {
      isSuccessfulTerminal,
      receiptCopied: hasSharedReceipt,
      receiptShareStatus: normalizedShareStatus,
      isSharingReceipt: normalizedShareStatus === "sharing",
    },
  };
}
