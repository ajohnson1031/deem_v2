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
  amount: {
    label: string;
    value: string;
    parsedLabel: string;
    helperText: string;
    minLabel: string;
    maxLabel: string;
  };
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
      message:
        "Your quote is ready to review. If everything looks good, confirm to start the conversion.",
      tone: "success",
    });
  }

  return {
    title: "Quote",
    subtitle:
      "Review the amount to convert from this gift card, then generate a quote before confirming.",
    amount: {
      label: "Amount (USD)",
      value: amountUsd,
      parsedLabel: `Parsed amount: ${formatUsdFromCents(amountCents)}`,
      helperText: "Enter the gift card balance you want to convert.",
      minLabel: `Min ${formatUsdFromCents(QUOTE_MIN_CENTS)}`,
      maxLabel: `Max ${formatUsdFromCents(QUOTE_MAX_CENTS)}`,
    },
    bank: {
      title: "Cashout destination",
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
      getQuoteLabel: loadingQuote ? "Getting quote…" : "Get Quote",
      confirmLabel: loadingConvert ? "Starting conversion…" : "Confirm conversion",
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
