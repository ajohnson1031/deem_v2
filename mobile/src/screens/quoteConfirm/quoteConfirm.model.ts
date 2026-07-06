import { formatUsdFromCents, QUOTE_MAX_CENTS, QUOTE_MIN_CENTS } from "@/src/features/quotes";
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
  };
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

function quoteRateLabel(quote: QuoteResponse | null, amountCents: number) {
  const xrpAmount = quoteNumber(quote, "xrpAmount");

  if (!xrpAmount || amountCents <= 0) return "1 XRP = —";

  return `1 XRP ≈ $${(amountCents / 100 / xrpAmount).toFixed(2)}`;
}

export function createQuoteConfirmModel({
  giftCardId,
  amountUsd,
  amountCents,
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
      message:
        "Your bank account was linked successfully and is now available as a cashout destination.",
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

  if (quote) {
    banners.push({
      title: "Quote ready",
      message: "Review the rate, fee, and XRP amount before continuing.",
      tone: "success",
    });
  }

  return {
    title: "Your Quote",
    subtitle: "Review the conversion estimate before continuing.",
    card: {
      title: "Visa Gift Card",
      subtitle: `Card ID ${giftCardId || "—"}`,
      amountLabel: formatUsdFromCents(amountCents),
    },
    receive: {
      label: "You receive",
      value: formatXrp(xrpAmount),
      helper: quote ? "Estimated XRP after fees" : "Generate a quote to preview XRP received.",
    },
    amount: {
      label: "Gift card balance",
      value: amountUsd,
      parsedLabel: `Parsed amount: ${formatUsdFromCents(amountCents)}`,
      helperText: "Confirm the gift card balance you want to convert.",
      minLabel: `Min ${formatUsdFromCents(QUOTE_MIN_CENTS)}`,
      maxLabel: `Max ${formatUsdFromCents(QUOTE_MAX_CENTS)}`,
    },
    rows: [
      {
        label: "Exchange rate",
        value: quoteRateLabel(quote, amountCents),
        helper: quote ? "Estimated at quote time" : "Available after quote",
      },
      {
        label: "Processing fee",
        value: typeof feeCents === "number" ? formatUsdFromCents(feeCents) : "—",
        helper: "Provider and platform processing",
      },
      {
        label: "Net received",
        value: typeof netCents === "number" ? formatUsdFromCents(netCents) : "—",
        helper: "Estimated value after fees",
      },
    ],
    bank: {
      title: "Payout destination",
      description:
        "Select a bank now to avoid pausing later, or continue without one and link it during payout.",
      loading: banksLoading,
      options: bankOptions,
      selectedOption,
      emptyTitle: "No banks linked yet.",
      emptyDescription:
        "You can link a bank now or continue without one and add it later if payout needs a destination.",
    },
    quote,
    banners,
    actions: {
      canRequestQuote: Boolean(giftCardId && amountCents > 0 && !loadingQuote && !loadingConvert),
      getQuoteLabel: loadingQuote ? "Getting Quote…" : quote ? "Refresh Quote" : "Get Quote",
      confirmLabel: loadingConvert ? "Starting Conversion…" : quote ? "Continue" : "Continue",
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
