import quoteCopy from "./quoteCopy.json";

export const QUOTE_MIN_CENTS = 1000;
export const QUOTE_MAX_CENTS = 25000;

export type QuoteValidationError = {
  title: string;
  message: string;
};

export type QuoteValidationResult = { ok: true } | { ok: false; error: QuoteValidationError };

type QuoteCopy = {
  validation: {
    missingGiftCard: QuoteValidationError;
    amountRequired: QuoteValidationError;
    amountBelowMin: QuoteValidationError;
    amountAboveMax: QuoteValidationError;
  };
};

const copy = quoteCopy as QuoteCopy;

function fillTemplate(value: string, replacements: Record<string, string>) {
  return Object.entries(replacements).reduce(
    (acc, [key, replacement]) => acc.replaceAll(`{{${key}}}`, replacement),
    value,
  );
}

export function centsFromUsdString(value: string) {
  const clean = value.replace(/[^\d.]/g, "");
  if (!clean) return 0;

  const [dollars, frac = ""] = clean.split(".");
  const frac2 = (frac + "00").slice(0, 2);

  const result = parseInt(dollars || "0", 10) * 100 + parseInt(frac2 || "0", 10);

  return Number.isFinite(result) ? result : 0;
}

export function usdStringFromCents(cents: number) {
  const dollars = Math.floor(cents / 100);
  const remainder = String(cents % 100).padStart(2, "0");
  return `${dollars}.${remainder}`;
}

export function formatUsdFromCents(cents?: number | null) {
  if (typeof cents !== "number") return "—";
  return `$${(cents / 100).toFixed(2)}`;
}

export function validateQuoteRequest({
  giftCardId,
  amountCents,
}: {
  giftCardId: string;
  amountCents: number;
}): QuoteValidationResult {
  if (!giftCardId) {
    return {
      ok: false,
      error: copy.validation.missingGiftCard,
    };
  }

  if (!amountCents || amountCents <= 0) {
    return {
      ok: false,
      error: copy.validation.amountRequired,
    };
  }

  if (amountCents < QUOTE_MIN_CENTS) {
    return {
      ok: false,
      error: {
        title: copy.validation.amountBelowMin.title,
        message: fillTemplate(copy.validation.amountBelowMin.message, {
          minAmount: formatUsdFromCents(QUOTE_MIN_CENTS),
        }),
      },
    };
  }

  if (amountCents > QUOTE_MAX_CENTS) {
    return {
      ok: false,
      error: {
        title: copy.validation.amountAboveMax.title,
        message: fillTemplate(copy.validation.amountAboveMax.message, {
          maxAmount: formatUsdFromCents(QUOTE_MAX_CENTS),
        }),
      },
    };
  }

  return { ok: true };
}
