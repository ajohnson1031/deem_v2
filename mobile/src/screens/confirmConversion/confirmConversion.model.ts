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

export function createConfirmConversionModel({
  quoteId,
  giftCardId,
  amountCents,
  xrpAmount,
  bankLabel,
  loading,
  error,
}: ConfirmConversionModelInput): ConfirmConversionModel {
  return {
    title: "Confirm Conversion",
    subtitle: "Review the final details before starting conversion.",
    hero: {
      fromLabel: "Pay with",
      fromValue: giftCardId ? `Gift Card ${giftCardId}` : "Gift Card",
      toLabel: "Receive",
      toValue: bankLabel ? `${formatXrp(xrpAmount)} → ${bankLabel}` : formatXrp(xrpAmount),
      etaLabel: "ETA 3–5 minutes",
    },
    rows: [
      {
        label: "Card Value",
        value: formatUsdFromCents(amountCents),
      },
      {
        label: "You Receive",
        value: formatXrp(xrpAmount),
      },
      {
        label: "Destination",
        value: bankLabel ?? "XRP Wallet",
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
