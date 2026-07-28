import { normalizeLast4 } from "@/src/features/giftCards/addCard";

export type AddCardType = "OPEN_LOOP" | "STORE";

// Linear flow instead of the old independent entryMode+stage axes: scanning
// is simulated (there's no real camera/OCR here), so "detected" is the mock
// scan result and "scanFailed"/"balanceFailed" map to real API failures
// during that simulated scan / the real balance check, not a fabricated
// random failure.
export type AddCardScreenState =
  | "scan"
  | "scanning"
  | "detected"
  | "scanFailed"
  | "manual"
  | "balanceReady"
  | "balanceFailed"
  | "alreadyLinked";

export type AddCardTypeOption = {
  value: AddCardType;
  label: string;
  description: string;
};

export type AddCardField = {
  key: "brand" | "last4";
  label: string;
  placeholder: string;
  value: string;
};

export type AddCardDetectedCard = {
  brand: string;
  last4: string;
};

export type AddCardModelInput = {
  screenState: AddCardScreenState;
  type: AddCardType;
  brand: string;
  last4: string;
  loading: boolean;
  detectedCard?: AddCardDetectedCard | null;
  balanceCents?: number | null;
  errorMessage?: string | null;
};

export type AddCardModel = {
  title: string;
  screenState: AddCardScreenState;
  loading: boolean;

  type: AddCardType;
  brand: string;
  last4: string;
  cleanedLast4: string;

  scan: {
    title: string;
    body: string;
  };
  scanning: {
    title: string;
    body: string;
  };
  detected: {
    card: AddCardDetectedCard | null;
    badgeLabel: string;
    body: string;
  };
  scanFailed: {
    title: string;
    body: string;
  };
  manual: {
    typeTitle: string;
    typeOptions: AddCardTypeOption[];
    fields: AddCardField[];
  };
  balanceReady: {
    title: string;
    maskedLabel: string;
    valueLabel: string;
  };
  balanceFailed: {
    title: string;
    body: string;
  };
  alreadyLinked: {
    title: string;
    body: string;
  };

  actions: {
    primaryLabel: string;
    canSubmitPrimary: boolean;
    showSecondary: boolean;
    secondaryLabel: string;
  };

  validation: {
    hasBrand: boolean;
    hasValidLast4: boolean;
    canSubmitManual: boolean;
  };
};

function formatMaskedLabel(card: AddCardDetectedCard | null) {
  if (!card) return "";

  return `${card.brand} •••• ${card.last4}`;
}

function formatUsd(cents: number | null | undefined) {
  if (typeof cents !== "number") return "$0.00";

  return `$${(cents / 100).toFixed(2)}`;
}

function getPrimaryLabel(screenState: AddCardScreenState, loading: boolean) {
  if (screenState === "scanning") return "Cancel";

  if (loading) {
    if (screenState === "manual" || screenState === "detected") return "Checking balance…";
    if (screenState === "balanceFailed" || screenState === "scanFailed") return "Retrying…";
  }

  if (screenState === "scan") return "Scan Card";
  if (screenState === "detected") return "Continue";
  if (screenState === "scanFailed") return "Try Again";
  if (screenState === "manual") return "Continue";
  if (screenState === "balanceReady") return "Continue to Quote";
  if (screenState === "balanceFailed") return "Try Again";
  if (screenState === "alreadyLinked") return "View Card";

  return "Continue";
}

function getSecondaryLabel(screenState: AddCardScreenState) {
  if (screenState === "alreadyLinked") return "Try Different Card";

  return "Enter Manually";
}

export function createAddCardModel({
  screenState,
  type,
  brand,
  last4,
  loading,
  detectedCard = null,
  balanceCents = null,
  errorMessage,
}: AddCardModelInput): AddCardModel {
  const cleanedLast4 = normalizeLast4(last4);
  const hasBrand = brand.trim().length > 0;
  const hasValidLast4 = cleanedLast4.length === 4;
  const canSubmitManual = hasBrand && hasValidLast4 && !loading;

  const canSubmitPrimary =
    screenState === "manual" ? canSubmitManual : screenState === "scanning" ? true : !loading;

  const showSecondary =
    screenState === "scan" ||
    screenState === "scanFailed" ||
    screenState === "balanceFailed" ||
    screenState === "alreadyLinked";

  const linkedCardLabel = formatMaskedLabel(
    detectedCard ?? (hasBrand && hasValidLast4 ? { brand, last4: cleanedLast4 } : null),
  );

  return {
    title: "Add a Card",
    screenState,
    loading,

    type,
    brand,
    last4,
    cleanedLast4,

    scan: {
      title: "Scan your card",
      body: "We’ll find the balance and card details automatically.",
    },
    scanning: {
      title: "Analyzing card…",
      body: "Hold steady — this only takes a second.",
    },
    detected: {
      card: detectedCard,
      badgeLabel: "Card detected",
      body: "Looks good? We’ll check the balance next.",
    },
    scanFailed: {
      title: "Couldn’t read that card",
      body: errorMessage ?? "Try lining it up in better light, or enter the details yourself.",
    },
    manual: {
      typeTitle: "Card type",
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
      ],
    },
    balanceReady: {
      title: "Available Balance",
      maskedLabel: formatMaskedLabel(detectedCard),
      valueLabel: formatUsd(balanceCents),
    },
    balanceFailed: {
      title: "Couldn’t verify this card",
      body:
        errorMessage ??
        "The balance couldn’t be confirmed. Double-check the details, or try a different card.",
    },
    alreadyLinked: {
      title: "This card is already added",
      body: linkedCardLabel
        ? `${linkedCardLabel} is already in My Cards.`
        : "This card is already in My Cards.",
    },

    actions: {
      primaryLabel: getPrimaryLabel(screenState, loading),
      canSubmitPrimary,
      showSecondary,
      secondaryLabel: getSecondaryLabel(screenState),
    },

    validation: {
      hasBrand,
      hasValidLast4,
      canSubmitManual,
    },
  };
}
