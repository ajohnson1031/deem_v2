import { normalizeLast4 } from "@/src/features/giftCards/addCard";

export type AddCardType = "OPEN_LOOP" | "STORE";

export type AddCardStage = "idle" | "creating" | "checking";

export type AddCardEntryMode = "scan" | "manual";

export type AddCardTypeOption = {
  value: AddCardType;
  label: string;
  description: string;
};

export type AddCardField = {
  key: "brand" | "last4" | "balance";
  label: string;
  placeholder: string;
  value: string;
};

export type AddCardModelInput = {
  type: AddCardType;
  brand: string;
  last4: string;
  loading: boolean;
  stage: AddCardStage;
  entryMode?: AddCardEntryMode;
};

export type AddCardModel = {
  title: string;
  subtitle: string;
  type: AddCardType;
  brand: string;
  last4: string;
  cleanedLast4: string;
  entryMode: AddCardEntryMode;
  loading: boolean;
  stage: AddCardStage;
  loadingLabel: string;
  submitLabel: string;
  scanLabel: string;
  manualLabel: string;
  helperText: string;
  scanTitle: string;
  scanDescription: string;
  typeTitle: string;
  detailsTitle: string;
  balanceTitle: string;
  balanceValue: string;
  typeOptions: AddCardTypeOption[];
  fields: AddCardField[];
  validation: {
    hasBrand: boolean;
    hasValidLast4: boolean;
    canSubmit: boolean;
  };
};

export function getAddCardLoadingLabel(stage: AddCardStage) {
  if (stage === "creating") return "Saving card…";
  if (stage === "checking") return "Checking balance…";

  return "Working…";
}

export function createAddCardModel({
  type,
  brand,
  last4,
  loading,
  stage,
  entryMode = "scan",
}: AddCardModelInput): AddCardModel {
  const cleanedLast4 = normalizeLast4(last4);
  const hasBrand = brand.trim().length > 0;
  const hasValidLast4 = cleanedLast4.length === 4;

  return {
    title: "Add Card",
    subtitle:
      entryMode === "scan"
        ? "Scan your gift card to capture the details."
        : "Enter card details to check the available balance.",
    type,
    brand,
    last4,
    cleanedLast4,
    entryMode,
    loading,
    stage,
    loadingLabel: getAddCardLoadingLabel(stage),
    submitLabel: loading
      ? getAddCardLoadingLabel(stage)
      : entryMode === "scan"
        ? "Scan Card"
        : "Check Balance",
    scanLabel: "Scan Card",
    manualLabel: "Manual Entry",
    helperText:
      entryMode === "scan"
        ? "Position the card inside the frame. Make sure the card number and balance area are visible."
        : "Enter the card brand and last 4 digits manually.",
    scanTitle: "Position your card",
    scanDescription: "Align the card within the reticle to capture details.",
    typeTitle: "Card Type",
    detailsTitle: "Card Details",
    balanceTitle: "Balance Check",
    balanceValue: "Balance will appear after verification.",
    typeOptions: [
      {
        value: "OPEN_LOOP",
        label: "Prepaid",
        description: "Visa, Mastercard, Amex, and similar prepaid cards.",
      },
      {
        value: "STORE",
        label: "Gift Card",
        description: "Retailer-specific cards like Amazon, Target, or Best Buy.",
      },
    ],
    fields: [
      {
        key: "brand",
        label: "Card Brand",
        placeholder: "Visa, Amazon, Target",
        value: brand,
      },
      {
        key: "last4",
        label: "Last 4 Digits",
        placeholder: "1234",
        value: last4,
      },
      {
        key: "balance",
        label: "Balance",
        placeholder: "$0.00",
        value: "",
      },
    ],
    validation: {
      hasBrand,
      hasValidLast4,
      canSubmit: hasBrand && hasValidLast4 && !loading,
    },
  };
}
