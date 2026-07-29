import type { QuoteResponse } from "@/src/lib/contracts";

export type QuoteConfirmBannerTone = "success" | "warning" | "error" | "info";

export type QuoteConfirmBanner = {
  title: string;
  message: string;
  tone: QuoteConfirmBannerTone;
};

export type QuoteConfirmSummaryRow = {
  label: string;
  value: string;
  emphasis?: boolean;
};

export type QuoteConfirmModelInput = {
  giftCardId: string;
  brand?: string | null;
  last4?: string | null;
  amountUsd: string;
  amountCents: number;
  maxAmountCents?: number | null;
  quote: QuoteResponse | null;
  quoteError?: {
    title: string;
    message: string;
  } | null;
  loadingQuote: boolean;
};

export type QuoteConfirmPercentOption = {
  label: string;
  cents: number;
  selected: boolean;
};

export type QuoteConfirmModel = {
  title: string;
  card: {
    brand: string | null;
    name: string;
    availableLabel: string;
  };
  amount: {
    value: string;
    hint: string;
    caption: string;
    validationMessage: string | null;
    percentOptions: QuoteConfirmPercentOption[];
  };
  rows: QuoteConfirmSummaryRow[];
  banners: QuoteConfirmBanner[];
  actions: {
    primaryLabel: string;
    canConfirm: boolean;
  };
  state: {
    giftCardId: string;
    loadingQuote: boolean;
    hasQuote: boolean;
  };
};

export function formatUsdFromCents(cents?: number | null) {
  if (typeof cents !== "number") return "—";
  return `$${(cents / 100).toFixed(2)}`;
}

export function getAmountValidationMessage({
  amountCents,
  maxAmountCents,
}: {
  amountCents: number;
  maxAmountCents?: number | null;
}) {
  if (amountCents <= 0) return "Enter an amount greater than $0.";
  if (typeof maxAmountCents === "number" && maxAmountCents > 0 && amountCents > maxAmountCents) {
    return "Amount exceeds this card’s balance.";
  }

  return null;
}

const PERCENT_STEPS = [
  { label: "25%", fraction: 0.25 },
  { label: "50%", fraction: 0.5 },
  { label: "75%", fraction: 0.75 },
  { label: "Max", fraction: 1 },
];

function buildPercentOptions(
  maxAmountCents: number | null | undefined,
  amountCents: number,
): QuoteConfirmPercentOption[] {
  if (!maxAmountCents || maxAmountCents <= 0) return [];

  return PERCENT_STEPS.map((step) => {
    const cents = step.fraction === 1 ? maxAmountCents : Math.round(maxAmountCents * step.fraction);

    return { label: step.label, cents, selected: cents === amountCents };
  });
}

// The backend's real response shape (backend/src/modules/quotes/routes.ts) is
// {quote: {id, inputCents, outputXrp}, ui: {feeLabel, rateLabel, totalLabel}}
// — fee/rate only ever come back as backend-formatted strings, never raw
// cents/rate numbers, so read those directly rather than recomputing them.
function outputXrp(quote: QuoteResponse | null) {
  const value = (quote?.quote as { outputXrp?: number } | undefined)?.outputXrp;
  return typeof value === "number" ? value : null;
}

function receiveLabel(quote: QuoteResponse | null) {
  const xrp = outputXrp(quote);
  return typeof xrp === "number" ? `${xrp.toFixed(2)} XRP` : "—";
}

export function createQuoteConfirmModel({
  giftCardId,
  brand,
  last4,
  amountUsd,
  amountCents,
  maxAmountCents,
  quote,
  quoteError,
  loadingQuote,
}: QuoteConfirmModelInput): QuoteConfirmModel {
  const validationMessage = getAmountValidationMessage({ amountCents, maxAmountCents });

  const banners: QuoteConfirmBanner[] = [];

  if (quoteError) {
    banners.push({
      title: quoteError.title,
      message: quoteError.message,
      tone: "warning",
    });
  }

  const cardName = brand ? `${brand}${last4 ? ` •••• ${last4}` : ""}` : "Gift Card";

  const hasQuote = Boolean(quote);

  return {
    title: "Quote",
    card: {
      brand: brand ?? null,
      name: cardName,
      availableLabel: `Available: ${formatUsdFromCents(maxAmountCents)}`,
    },
    amount: {
      value: amountUsd,
      hint: "Tap to enter an exact amount",
      caption: "Amount to convert",
      validationMessage,
      percentOptions: buildPercentOptions(maxAmountCents, amountCents),
    },
    rows: [
      {
        label: "Exchange Rate",
        value: quote?.ui?.rateLabel ?? "—",
      },
      {
        label: "Fee",
        value: quote?.ui?.feeLabel ?? "—",
      },
      {
        label: "You’ll Receive",
        value: receiveLabel(quote),
        emphasis: true,
      },
    ],
    banners,
    actions: {
      primaryLabel: loadingQuote ? "Getting Quote…" : "Review & Convert",
      canConfirm: !validationMessage && !loadingQuote && hasQuote,
    },
    state: {
      giftCardId,
      loadingQuote,
      hasQuote,
    },
  };
}
