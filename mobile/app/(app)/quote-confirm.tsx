import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, ScrollView, View } from "react-native";

import { createConversion, createQuote, getBankAccounts } from "@/src/api";
import {
  QuoteSummaryCard,
  centsFromUsdString,
  usdStringFromCents,
  validateQuoteRequest,
} from "@/src/features/quotes";
import type { BankAccountDto, QuoteResponse } from "@/src/lib/contracts";
import { getAppErrorCopy } from "@/src/lib/errors";
import { QuoteConfirmScenario } from "@/src/scenarios";
import { createQuoteConfirmModel } from "@/src/screens/quoteConfirm";
import { useAuth } from "@/src/state/auth";

type InlineQuoteError = {
  title: string;
  message: string;
};

export default function QuoteConfirmScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    giftCardId?: string;
    prefillCents?: string;
    refreshBanks?: string;
    bankLinked?: string;
  }>();

  const { token } = useAuth();

  const giftCardId = params.giftCardId ?? "";
  const prefillCents = params.prefillCents ? parseInt(params.prefillCents, 10) : 0;

  const [amountUsd, setAmountUsd] = useState(
    prefillCents ? usdStringFromCents(prefillCents) : "25.00",
  );

  const [loadingQuote, setLoadingQuote] = useState(false);
  const [loadingConvert, setLoadingConvert] = useState(false);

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

  async function onConfirm() {
    if (!token) return;

    if (!quote?.quote?.id) {
      setQuoteError({
        title: "Missing quote",
        message: "Please generate a quote first.",
      });
      return;
    }

    setLoadingConvert(true);

    try {
      const response = await createConversion({
        token,
        body: {
          quoteId: quote.quote.id,
          ...(selectedBankId ? { bankAccountId: selectedBankId } : {}),
        },
      });

      router.replace({
        pathname: "/(app)/conversions/[id]",
        params: {
          id: response.conversion.id,
          started: "1",
        },
      });
    } catch (e: any) {
      const copy = getAppErrorCopy(e, "Conversion failed");
      Alert.alert(copy.title, copy.message);
    } finally {
      setLoadingConvert(false);
    }
  }

  const model = useMemo(
    () =>
      createQuoteConfirmModel({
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
          quoteSummary={
            quote ? (
              <QuoteSummaryCard
                quote={quote}
                fallbackInputCents={amountCents}
                loading={loadingConvert}
                onConfirm={onConfirm}
              />
            ) : null
          }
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
