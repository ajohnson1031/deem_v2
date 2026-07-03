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

  return {
    title: "Receipt",
    subtitle: isSuccessfulTerminal
      ? "Your conversion has finished processing."
      : "Here is the latest available summary for this conversion.",
    banners,
    stateCard,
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
