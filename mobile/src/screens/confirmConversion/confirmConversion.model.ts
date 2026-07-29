export type ConfirmConversionModelInput = {
  quoteId: string;
  brand?: string | null;
  last4?: string | null;
  amountCents: number;
  xrpAmount?: string | null;
  rateLabel?: string | null;
  feeLabel?: string | null;
  loading: boolean;
  error?: string | null;
};

export type ConfirmConversionRow = {
  label: string;
  value: string;
  emphasis?: boolean;
};

export type ConfirmConversionModel = {
  title: string;
  rows: ConfirmConversionRow[];
  actions: {
    confirmLabel: string;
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

  return `${numeric.toFixed(2)} XRP`;
}

function cardLabel(brand?: string | null, last4?: string | null) {
  if (!brand) return "Gift Card";

  return `${brand}${last4 ? ` •••• ${last4}` : ""}`;
}

export function createConfirmConversionModel({
  quoteId,
  brand,
  last4,
  amountCents,
  xrpAmount,
  rateLabel,
  feeLabel,
  loading,
  error,
}: ConfirmConversionModelInput): ConfirmConversionModel {
  return {
    title: "Confirm & Convert",
    rows: [
      { label: "Converting", value: cardLabel(brand, last4) },
      { label: "Amount", value: formatUsdFromCents(amountCents) },
      { label: "Exchange Rate", value: rateLabel ?? "—" },
      { label: "Fee", value: feeLabel ?? "—" },
      // No bank picker exists upstream on the Quote screen (that's the
      // Withdraw flow's job) — this conversion always credits the wallet.
      { label: "Destination", value: "XRP Wallet" },
      { label: "You’ll Receive", value: formatXrp(xrpAmount), emphasis: true },
    ],
    actions: {
      confirmLabel: loading ? "Starting Conversion…" : "Confirm & Convert",
      canConfirm: Boolean(quoteId) && !loading,
    },
    state: {
      quoteId,
      loading,
      error,
    },
  };
}
