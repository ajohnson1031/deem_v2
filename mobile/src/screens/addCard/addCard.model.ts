import { normalizeLast4 } from "@/src/features/giftCards/addCard";

export type AddCardType = "OPEN_LOOP" | "STORE";

export type AddCardStage = "idle" | "creating" | "checking";

export type AddCardEntryMode = "scan" | "manual";

export type AddCardTypeOption = {
  value: AddCardType;
  label: string;
  description: string;
};

export type AddCardInstruction = {
  title: string;
  description: string;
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
  typeOptions: AddCardTypeOption[];
  instructions: AddCardInstruction[];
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
    subtitle: "Scan the card to verify balance and card details, or enter details manually.",
    type,
    brand,
    last4,
    cleanedLast4,
    entryMode,
    loading,
    stage,
    loadingLabel: getAddCardLoadingLabel(stage),
    submitLabel: loading ? getAddCardLoadingLabel(stage) : "Scan Card",
    scanLabel: "Scan",
    manualLabel: "Manual",
    helperText:
      entryMode === "scan"
        ? "Scan your card with the balance and card details visible."
        : "Enter card details manually if scanning is unavailable.",
    typeOptions: [
      {
        value: "OPEN_LOOP",
        label: "Open-loop",
        description: "Visa, Mastercard, Amex, and similar prepaid cards.",
      },
      {
        value: "STORE",
        label: "Store",
        description: "Retailer-specific cards like Amazon, Target, or Best Buy.",
      },
    ],
    instructions: [
      {
        title: "1. Scan or enter details",
        description: "Capture the card information needed to validate the card.",
      },
      {
        title: "2. Check balance",
        description: "We verify the available value before creating a quote.",
      },
      {
        title: "3. Review quote",
        description: "You approve the exchange rate, fee, and XRP amount before converting.",
      },
    ],
    validation: {
      hasBrand,
      hasValidLast4,
      canSubmit: hasBrand && hasValidLast4 && !loading,
    },
  };
}
