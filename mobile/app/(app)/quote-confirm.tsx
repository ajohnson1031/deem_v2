import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";

import { createQuote } from "@/src/api";
import {
  centsFromUsdString,
  usdStringFromCents,
  validateQuoteRequest,
} from "@/src/features/quotes";
import { ScrollableScreen } from "@/src/layout";
import type { QuoteResponse } from "@/src/lib/contracts";
import { getAppErrorCopy } from "@/src/lib/errors";
import { APP_ROUTES } from "@/src/navigation";
import { QuoteConfirmScenario } from "@/src/scenarios";
import { createQuoteConfirmModel, getAmountValidationMessage } from "@/src/screens/quoteConfirm";
import { useAuth } from "@/src/state/auth";

type InlineQuoteError = {
  title: string;
  message: string;
};

function quoteValue(quote: QuoteResponse | null, key: string) {
  const container = quote?.quote as Record<string, unknown> | undefined;
  const direct = quote as unknown as Record<string, unknown> | undefined;
  const value = container?.[key] ?? direct?.[key];

  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);

  return "";
}

const QUOTE_DEBOUNCE_MS = 500;

export default function QuoteConfirmScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    giftCardId?: string;
    brand?: string;
    last4?: string;
    prefillCents?: string;
    maxCents?: string;
  }>();

  const { token } = useAuth();

  const giftCardId = params.giftCardId ?? "";
  const prefillCents = params.prefillCents ? parseInt(params.prefillCents, 10) : 0;
  const maxAmountCents = params.maxCents ? parseInt(params.maxCents, 10) : null;

  const [amountUsd, setAmountUsd] = useState(
    prefillCents ? usdStringFromCents(prefillCents) : "25.00",
  );

  const [loadingQuote, setLoadingQuote] = useState(false);

  const [quote, setQuote] = useState<QuoteResponse | null>(null);
  const [quoteError, setQuoteError] = useState<InlineQuoteError | null>(null);

  const amountCents = useMemo(() => centsFromUsdString(amountUsd), [amountUsd]);

  const fetchQuote = useCallback(async () => {
    if (!token) return;

    const validation = validateQuoteRequest({ giftCardId, amountCents });

    if (!validation.ok) {
      setQuote(null);
      setQuoteError(validation.error);
      return;
    }

    setQuoteError(null);
    setLoadingQuote(true);

    try {
      const response = await createQuote({
        token,
        body: { giftCardId, amountCents },
      });

      setQuote(response);
    } catch (e: any) {
      const copy = getAppErrorCopy(e, "Quote failed");

      setQuote(null);
      setQuoteError({ title: copy.title, message: copy.message });
    } finally {
      setLoadingQuote(false);
    }
  }, [amountCents, giftCardId, token]);

  // Auto-fetches a fresh quote whenever the amount settles (no explicit "Get
  // Quote" step, matching the mock — the estimate just appears as you type).
  // Skips the round trip entirely while the amount fails card-balance
  // validation, since the backend would just reject it too.
  useEffect(() => {
    if (getAmountValidationMessage({ amountCents, maxAmountCents })) {
      setQuote(null);
      setQuoteError(null);
      return;
    }

    const timer = setTimeout(() => {
      fetchQuote();
    }, QUOTE_DEBOUNCE_MS);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amountCents, maxAmountCents]);

  function onConfirm() {
    const quoteId = quoteValue(quote, "id");

    if (!quoteId) return;

    router.push({
      pathname: APP_ROUTES.confirmConversion,
      params: {
        quoteId,
        giftCardId,
        brand: params.brand ?? "",
        last4: params.last4 ?? "",
        amountCents: amountCents.toString(),
        xrpAmount: quoteValue(quote, "outputXrp"),
        rateLabel: quote?.ui?.rateLabel ?? "",
        feeLabel: quote?.ui?.feeLabel ?? "",
      },
    });
  }

  const model = useMemo(
    () =>
      createQuoteConfirmModel({
        giftCardId,
        brand: params.brand,
        last4: params.last4,
        amountUsd,
        amountCents,
        maxAmountCents,
        quote,
        quoteError,
        loadingQuote,
      }),
    [
      amountCents,
      amountUsd,
      giftCardId,
      loadingQuote,
      maxAmountCents,
      params.brand,
      params.last4,
      quote,
      quoteError,
    ],
  );

  return (
    <ScrollableScreen>
      <QuoteConfirmScenario
        model={model}
        onChangeAmount={(text) => {
          setAmountUsd(text);
          setQuote(null);
          setQuoteError(null);
        }}
        onConfirm={onConfirm}
        onBack={() => router.back()}
      />
    </ScrollableScreen>
  );
}
