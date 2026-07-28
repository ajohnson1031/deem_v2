import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ScrollView, View } from "react-native";

import { createQuote, getBankAccounts } from "@/src/api";
import {
  centsFromUsdString,
  usdStringFromCents,
  validateQuoteRequest,
} from "@/src/features/quotes";
import type { BankAccountDto, QuoteResponse } from "@/src/lib/contracts";
import { getAppErrorCopy } from "@/src/lib/errors";
import { APP_ROUTES } from "@/src/navigation";
import { QuoteConfirmScenario } from "@/src/scenarios";
import { createQuoteConfirmModel } from "@/src/screens/quoteConfirm";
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

export default function QuoteConfirmScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    giftCardId?: string;
    prefillCents?: string;
    maxCents?: string;
    refreshBanks?: string;
    bankLinked?: string;
  }>();

  const { token } = useAuth();

  const giftCardId = params.giftCardId ?? "";
  const prefillCents = params.prefillCents ? parseInt(params.prefillCents, 10) : 0;
  const maxAmountCents = params.maxCents ? parseInt(params.maxCents, 10) : null;

  const [amountUsd, setAmountUsd] = useState(
    prefillCents ? usdStringFromCents(prefillCents) : "25.00",
  );

  const [loadingQuote, setLoadingQuote] = useState(false);
  const [loadingConvert] = useState(false);

  const [quote, setQuote] = useState<QuoteResponse | null>(null);
  const [quoteError, setQuoteError] = useState<InlineQuoteError | null>(null);

  const [banksLoading, setBanksLoading] = useState(false);
  const [banks, setBanks] = useState<BankAccountDto[]>([]);
  const [selectedBankId, setSelectedBankId] = useState<string | null>(null);

  const amountCents = useMemo(() => centsFromUsdString(amountUsd), [amountUsd]);

  const loadBanks = useCallback(async () => {
    if (!token) return;

    setBanksLoading(true);

    try {
      const response = await getBankAccounts({ token });
      const list = Array.isArray(response) ? response : response.accounts;

      setBanks(list ?? []);

      if (list?.length) {
        setSelectedBankId((prev) => prev ?? list[list.length - 1].id);
      } else {
        setSelectedBankId(null);
      }
    } catch {
      setBanks([]);
      setSelectedBankId(null);
    } finally {
      setBanksLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadBanks();
  }, [loadBanks]);

  useEffect(() => {
    if (params.refreshBanks === "1") {
      loadBanks();
    }
  }, [params.refreshBanks, loadBanks]);

  async function onGetQuote() {
    if (!token) return;

    const validation = validateQuoteRequest({
      giftCardId,
      amountCents,
    });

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
        body: {
          giftCardId,
          amountCents,
        },
      });

      setQuote(response);
    } catch (e: any) {
      const copy = getAppErrorCopy(e, "Quote failed");

      setQuote(null);
      setQuoteError({
        title: copy.title,
        message: copy.message,
      });
    } finally {
      setLoadingQuote(false);
    }
  }

  function onConfirm() {
    const quoteId = quoteValue(quote, "id");

    if (!quoteId) {
      setQuoteError({
        title: "Missing quote",
        message: "Please generate a quote first.",
      });
      return;
    }

    const selectedBank = banks.find((bank) => bank.id === selectedBankId);

    router.push({
      pathname: APP_ROUTES.confirmConversion,
      params: {
        quoteId,
        giftCardId,
        amountCents: amountCents.toString(),
        xrpAmount: quoteValue(quote, "xrpAmount"),
        ...(selectedBankId ? { bankAccountId: selectedBankId } : {}),
        ...(selectedBank?.displayLabel ? { bankLabel: selectedBank.displayLabel } : {}),
      },
    });
  }

  const model = useMemo(
    () =>
      createQuoteConfirmModel({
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
        showBankLinkedBanner: params.bankLinked === "1",
      }),
    [
      amountCents,
      amountUsd,
      banks,
      banksLoading,
      giftCardId,
      loadingConvert,
      loadingQuote,
      maxAmountCents,
      params.bankLinked,
      quote,
      quoteError,
      selectedBankId,
    ],
  );

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: 24,
          flexGrow: 1,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <QuoteConfirmScenario
          model={model}
          onChangeAmount={(text) => {
            setAmountUsd(text);
            setQuote(null);
            setQuoteError(null);
          }}
          onGetQuote={onGetQuote}
          onConfirm={onConfirm}
          onBack={() => router.back()}
          onLinkBank={() =>
            router.push({
              pathname: "/(app)/bank/link",
              params: {
                returnToQuote: "1",
                giftCardId,
                amountCents: amountCents.toString(),
              },
            })
          }
          onSelectBank={setSelectedBankId}
          onContinueWithoutBank={() => setSelectedBankId(null)}
        />
      </ScrollView>
    </View>
  );
}
