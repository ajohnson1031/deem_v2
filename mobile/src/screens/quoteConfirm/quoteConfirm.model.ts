import type { BankAccountDto, QuoteResponse } from "@/src/lib/contracts";

export type QuoteConfirmBannerTone = "success" | "warning" | "error" | "info";

export type QuoteConfirmBanner = {
  title: string;
  message: string;
  tone: QuoteConfirmBannerTone;
};

export type QuoteConfirmBankOption = {
  id: string;
  label: string;
  masked?: string;
  selected: boolean;
};

export type QuoteConfirmSummaryRow = {
  label: string;
  value: string;
  helper?: string;
};

export type QuoteConfirmModelInput = {
  giftCardId: string;
  amountUsd: string;
  amountCents: number;
  maxAmountCents?: number | null;
  quote: QuoteResponse | null;
  quoteError?: {
    title: string;
    message: string;
  } | null;
  banks: BankAccountDto[];
  selectedBankId?: string | null;
  banksLoading: boolean;
  loadingQuote: boolean;
  loadingConvert: boolean;
  showBankLinkedBanner: boolean;
};

export type QuoteConfirmPercentOption = {
  label: string;
  cents: number;
  selected: boolean;
};

export type QuoteConfirmModel = {
  title: string;
  subtitle: string;
  card: {
    title: string;
    subtitle: string;
    amountLabel: string;
  };
  receive: {
    label: string;
    value: string;
    helper: string;
  };
  amount: {
    label: string;
    value: string;
    parsedLabel: string;
    helperText: string;
    minLabel: string;
    maxLabel: string;
    percentOptions: QuoteConfirmPercentOption[];
  };
  quoteDetailsTitle: string;
  rows: QuoteConfirmSummaryRow[];
  bank: {
    title: string;
    description: string;
    loading: boolean;
    options: QuoteConfirmBankOption[];
    selectedOption: QuoteConfirmBankOption | null;
    emptyTitle: string;
    emptyDescription: string;
  };
  quote: QuoteResponse | null;
  banners: QuoteConfirmBanner[];
  actions: {
    canRequestQuote: boolean;
    getQuoteLabel: string;
    confirmLabel: string;
    backDisabled: boolean;
  };
  state: {
    giftCardId: string;
    loadingQuote: boolean;
    loadingConvert: boolean;
    hasQuote: boolean;
  };
};

const QUOTE_MIN_CENTS = 1000;
const QUOTE_MAX_CENTS = 25000;

function formatUsdFromCents(cents?: number | null) {
  if (typeof cents !== "number") return "—";
  return `$${(cents / 100).toFixed(2)}`;
}

function formatBankLabel(bank: BankAccountDto) {
  return bank.displayLabel ?? "Bank Account";
}

function mapBankOption(
  bank: BankAccountDto,
  selectedBankId?: string | null,
): QuoteConfirmBankOption {
  return {
    id: bank.id,
    label: formatBankLabel(bank),
    masked: bank.masked,
    selected: bank.id === selectedBankId,
  };
}

function quoteNumber(quote: QuoteResponse | null, key: "xrpAmount" | "feeCents" | "netCents") {
  const container = quote?.quote as Record<string, unknown> | undefined;
  const direct = quote as unknown as Record<string, unknown> | undefined;
  const value = container?.[key] ?? direct?.[key];

  if (typeof value === "number") return value;

  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}

function formatXrp(value: number | null) {
  if (typeof value !== "number") return "— XRP";

  return `${value.toLocaleString(undefined, {
    maximumFractionDigits: 6,
  })} XRP`;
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

function quoteRateLabel(quote: QuoteResponse | null, amountCents: number) {
  const xrpAmount = quoteNumber(quote, "xrpAmount");

  if (!xrpAmount || amountCents <= 0) return "1 XRP = —";

  return `1 XRP ≈ $${(amountCents / 100 / xrpAmount).toFixed(2)}`;
}

export function createQuoteConfirmModel({
  giftCardId,
  amountUsd,
  amountCents,
  maxAmountCents,
  quote,
  quoteError,
  banks,
  selectedBankId,
  banksLoading,
  loadingQuote,
  loadingConvert,
  showBankLinkedBanner,
}: QuoteConfirmModelInput): QuoteConfirmModel {
  const bankOptions = banks.map((bank) => mapBankOption(bank, selectedBankId));
  const selectedOption = bankOptions.find((option) => option.selected) ?? null;
  const xrpAmount = quoteNumber(quote, "xrpAmount");
  const feeCents = quoteNumber(quote, "feeCents");
  const netCents = quoteNumber(quote, "netCents");

  const banners: QuoteConfirmBanner[] = [];

  if (showBankLinkedBanner) {
    banners.push({
      title: "Bank linked",
      message: "Your bank account was linked successfully.",
      tone: "success",
    });
  }

  if (quoteError) {
    banners.push({
      title: quoteError.title,
      message: quoteError.message,
      tone: "warning",
    });
  }

  return {
    title: "Your Quote",
    subtitle: quote
      ? "Review the estimate before continuing."
      : "Confirm the balance and get a quote.",
    card: {
      title: "Visa Gift Card",
      subtitle: giftCardId ? `Card ID ${giftCardId}` : "Card details pending",
      amountLabel: formatUsdFromCents(amountCents),
    },
    receive: {
      label: "You Receive (est.)",
      value: formatXrp(xrpAmount),
      helper: quote ? "Estimated XRP after processing fee" : "Get a quote to preview XRP received.",
    },
    amount: {
      label: "Gift Card Value",
      value: amountUsd,
      parsedLabel: formatUsdFromCents(amountCents),
      helperText: "Confirm the card value to convert.",
      minLabel: `Min ${formatUsdFromCents(QUOTE_MIN_CENTS)}`,
      maxLabel: `Max ${formatUsdFromCents(QUOTE_MAX_CENTS)}`,
      percentOptions: buildPercentOptions(maxAmountCents, amountCents),
    },
    quoteDetailsTitle: "Quote Details",
    rows: [
      {
        label: "Exchange Rate",
        value: quoteRateLabel(quote, amountCents),
      },
      {
        label: "Processing Fee",
        value: typeof feeCents === "number" ? formatUsdFromCents(feeCents) : "—",
      },
      {
        label: "Net Receive",
        value: typeof netCents === "number" ? formatUsdFromCents(netCents) : "—",
      },
    ],
    bank: {
      title: "Payout Destination",
      description: "Optional now. You can link a bank before payout if needed.",
      loading: banksLoading,
      options: bankOptions,
      selectedOption,
      emptyTitle: "No bank linked",
      emptyDescription: "Continue without a bank or link one before payout.",
    },
    quote,
    banners,
    actions: {
      canRequestQuote: Boolean(giftCardId && amountCents > 0 && !loadingQuote && !loadingConvert),
      getQuoteLabel: loadingQuote ? "Getting Quote…" : quote ? "Refresh Quote" : "Get Quote",
      confirmLabel: loadingConvert ? "Continuing…" : "Continue",
      backDisabled: loadingQuote || loadingConvert,
    },
    state: {
      giftCardId,
      loadingQuote,
      loadingConvert,
      hasQuote: Boolean(quote),
    },
  };
}
