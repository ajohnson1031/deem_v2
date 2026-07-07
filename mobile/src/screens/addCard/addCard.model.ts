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
  balanceStatusLabel: string;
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

  return "Preparing card…";
}

function getBalanceStatusLabel(stage: AddCardStage, loading: boolean) {
  if (stage === "checking" || loading) return "Checking now";

  return "Ready after verification";
}

function getBalanceValue(stage: AddCardStage, loading: boolean) {
  if (stage === "checking" || loading) {
    return "We’re verifying the card and checking available balance.";
  }

  return "Your available balance will appear after verification.";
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
  const canSubmit = entryMode === "scan" ? !loading : hasBrand && hasValidLast4 && !loading;

  return {
    title: "Add Card",
    subtitle:
      entryMode === "scan"
        ? "Scan a gift card to start a secure balance check."
        : "Enter the card brand and last 4 digits to check its available balance.",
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
    scanLabel: "Scan",
    manualLabel: "Manual Entry",
    helperText:
      entryMode === "scan"
        ? "Position the full card inside the reticle. Keep the card number and balance area visible."
        : "We use these details to verify the card before showing a quote.",
    scanTitle: "Scan your gift card",
    scanDescription: "Align the card within the reticle to capture its details.",
    typeTitle: "Card type",
    detailsTitle: "Enter card details",
    balanceTitle: "Balance check",
    balanceStatusLabel: getBalanceStatusLabel(stage, loading),
    balanceValue: getBalanceValue(stage, loading),
    typeOptions: [
      {
        value: "OPEN_LOOP",
        label: "Prepaid",
        description: "Visa, Mastercard, Amex, and similar cards.",
      },
      {
        value: "STORE",
        label: "Retailer",
        description: "Amazon, Target, Best Buy, and other store cards.",
      },
    ],
    fields: [
      {
        key: "brand",
        label: "Card brand",
        placeholder: "Visa, Amazon, Target",
        value: brand,
      },
      {
        key: "last4",
        label: "Last 4 digits",
        placeholder: "1234",
        value: last4,
      },
      {
        key: "balance",
        label: "Available balance",
        placeholder: "$0.00",
        value: "",
      },
    ],
    validation: {
      hasBrand,
      hasValidLast4,
      canSubmit,
    },
  };
}
