export type ConfirmConversionModelInput = {
  quoteId: string;
  giftCardId?: string | null;
  amountCents: number;
  xrpAmount?: string | null;
  bankLabel?: string | null;
  loading: boolean;
  error?: string | null;
};

export type ConfirmConversionRow = {
  label: string;
  value: string;
};

export type ConfirmConversionModel = {
  title: string;
  subtitle: string;
  hero: {
    fromLabel: string;
    fromValue: string;
    toLabel: string;
    toValue: string;
    etaLabel: string;
    warningTitle: string;
    warningDescription: string;
  };
  rows: ConfirmConversionRow[];
  actions: {
    confirmLabel: string;
    backLabel: string;
    canConfirm: boolean;
  };
  state: {
    quoteId: string;
    loading: boolean;
    error?: string | null;
  };
};

function formatUsdFromCents(cents: number) {
  if (!Number.isFinite(cents) || cents <= 0) return "—";

  return `$${(cents / 100).toFixed(2)}`;
}

function formatXrp(value?: string | null) {
  if (!value) return "— XRP";

  const numeric = Number(value);

  if (!Number.isFinite(numeric)) return `${value} XRP`;

  return `${numeric.toLocaleString(undefined, {
    maximumFractionDigits: 6,
  })} XRP`;
}

function formatGiftCardLabel(giftCardId?: string | null) {
  if (!giftCardId) return "Gift Card";

  if (giftCardId.toLowerCase().includes("gift card")) return giftCardId;

  return `Gift Card ${giftCardId}`;
}

export function createConfirmConversionModel({
  quoteId,
  giftCardId,
  amountCents,
  xrpAmount,
  bankLabel,
  loading,
  error,
}: ConfirmConversionModelInput): ConfirmConversionModel {
  const xrpLabel = formatXrp(xrpAmount);
  const destination = bankLabel ?? "XRP Wallet";

  return {
    title: "Confirm Conversion",
    subtitle: "This is the final review before your card is converted.",
    hero: {
      fromLabel: "Pay with",
      fromValue: formatGiftCardLabel(giftCardId),
      toLabel: "Receive",
      toValue: bankLabel ? `${xrpLabel} → ${bankLabel}` : xrpLabel,
      etaLabel: "ETA 3–5 minutes",
      warningTitle: "Final action",
      warningDescription:
        "After you tap Confirm & Convert, Deem will start the conversion using this quote.",
    },
    rows: [
      {
        label: "Card Value",
        value: formatUsdFromCents(amountCents),
      },
      {
        label: "You Receive",
        value: xrpLabel,
      },
      {
        label: "Destination",
        value: destination,
      },
      {
        label: "Quote ID",
        value: quoteId || "—",
      },
    ],
    actions: {
      confirmLabel: loading ? "Starting Conversion…" : "Confirm & Convert",
      backLabel: "Back",
      canConfirm: Boolean(quoteId) && !loading,
    },
    state: {
      quoteId,
      loading,
      error,
    },
  };
}
