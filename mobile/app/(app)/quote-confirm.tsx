import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { createConversion, createQuote, getBankAccounts } from "@/src/api";
import {
  FeedbackBanner,
  PrimaryButton,
  ScreenHeader,
  SecondaryAction,
  SectionCard,
} from "@/src/components/ui";
import {
  QuoteSummaryCard,
  centsFromUsdString,
  formatUsdFromCents,
  usdStringFromCents,
  validateQuoteRequest,
} from "@/src/features/quotes";
import type { BankAccountDto, QuoteResponse } from "@/src/lib/contracts";
import { getAppErrorCopy } from "@/src/lib/errors";
import { useAuth } from "@/src/state/auth";

type InlineQuoteError = {
  title: string;
  message: string;
};

export default function QuoteConfirmScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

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

  const selectedBank = banks.find((bank) => bank.id === selectedBankId) ?? null;
  const showBankLinkedBanner = params.bankLinked === "1";
  const showQuoteReadyBanner = Boolean(quote);
  const canRequestQuote = Boolean(token && giftCardId && amountCents > 0);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: insets.bottom + 28,
          flexGrow: 1,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenHeader
          title="Quote"
          subtitle="Review the amount to convert from this gift card, then generate a quote before confirming."
        />

        {showBankLinkedBanner ? (
          <View style={{ marginTop: 16 }}>
            <FeedbackBanner
              title="Bank linked"
              message="Your bank account was linked successfully and is now available as a cashout destination."
              tone="success"
            />
          </View>
        ) : null}

        {quoteError ? (
          <View style={{ marginTop: 16 }}>
            <FeedbackBanner title={quoteError.title} message={quoteError.message} tone="warn" />
          </View>
        ) : null}

        {showQuoteReadyBanner ? (
          <View style={{ marginTop: 16 }}>
            <FeedbackBanner
              title="Quote ready"
              message="Your quote is ready to review. If everything looks good, confirm to start the conversion."
              tone="success"
            />
          </View>
        ) : null}

        <SectionCard style={{ marginTop: 16 }}>
          <Text style={{ fontWeight: "800" }}>Amount (USD)</Text>

          <TextInput
            value={amountUsd}
            onChangeText={(text) => {
              setAmountUsd(text);
              setQuote(null);
              setQuoteError(null);
            }}
            keyboardType="decimal-pad"
            placeholder="25.00"
            style={{
              borderWidth: 1,
              borderColor: "#333",
              borderRadius: 10,
              padding: 12,
              marginTop: 8,
            }}
          />

          <Text style={{ marginTop: 8, opacity: 0.7 }}>
            Parsed amount: {formatUsdFromCents(amountCents)}
          </Text>
        </SectionCard>

        <SectionCard style={{ marginTop: 16 }}>
          <Text style={{ fontWeight: "800" }}>Cashout destination</Text>
          <Text style={{ marginTop: 6, opacity: 0.72, lineHeight: 20 }}>
            Select a bank now to avoid pausing later, or continue without one and link it during
            payout.
          </Text>

          {banksLoading ? (
            <View style={{ marginTop: 12, alignItems: "center" }}>
              <ActivityIndicator />
              <Text style={{ marginTop: 8, opacity: 0.7 }}>Loading linked banks…</Text>
            </View>
          ) : banks.length === 0 ? (
            <>
              <SectionCard style={{ marginTop: 12 }}>
                <Text style={{ fontWeight: "800" }}>No banks linked yet.</Text>
                <Text style={{ marginTop: 6, opacity: 0.75, lineHeight: 20 }}>
                  You can link a bank now or continue without one and add it later if payout needs a
                  destination.
                </Text>
              </SectionCard>

              <PrimaryButton
                label="Link a bank"
                onPress={() =>
                  router.push({
                    pathname: "/(app)/bank/link",
                    params: {
                      returnToQuote: "1",
                      giftCardId,
                      amountCents: amountCents.toString(),
                    },
                  })
                }
                style={{ marginTop: 12 }}
              />
            </>
          ) : (
            <>
              <FlatList
                scrollEnabled={false}
                style={{ marginTop: 12 }}
                data={banks}
                keyExtractor={(bank) => bank.id}
                ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                renderItem={({ item }) => {
                  const selected = item.id === selectedBankId;

                  return (
                    <Pressable
                      onPress={() => setSelectedBankId(item.id)}
                      style={{
                        borderWidth: 1,
                        borderColor: "#333",
                        borderRadius: 12,
                        padding: 12,
                        backgroundColor: selected ? "#fff" : "transparent",
                      }}
                    >
                      <Text style={{ fontWeight: "800" }}>
                        {item.displayLabel ?? "Bank Account"}
                      </Text>

                      {item.masked ? (
                        <Text style={{ marginTop: 4, opacity: 0.7 }}>•••• {item.masked}</Text>
                      ) : null}
                    </Pressable>
                  );
                }}
              />

              <SecondaryAction
                label="Continue without bank"
                onPress={() => setSelectedBankId(null)}
              />
            </>
          )}

          {selectedBank ? (
            <SectionCard style={{ marginTop: 12 }}>
              <Text style={{ fontWeight: "800" }}>Selected destination</Text>
              <Text style={{ marginTop: 6, opacity: 0.75 }}>
                {selectedBank.displayLabel ?? "Bank Account"}
                {selectedBank.masked ? ` •••• ${selectedBank.masked}` : ""}
              </Text>
            </SectionCard>
          ) : null}
        </SectionCard>

        <PrimaryButton
          label="Get Quote"
          onPress={onGetQuote}
          disabled={!canRequestQuote || loadingQuote || loadingConvert}
          loading={loadingQuote}
          style={{ marginTop: 18 }}
        />

        {quote ? (
          <QuoteSummaryCard
            quote={quote}
            fallbackInputCents={amountCents}
            loading={loadingConvert}
            onConfirm={onConfirm}
          />
        ) : null}

        <SecondaryAction
          label="Back"
          onPress={() => router.back()}
          disabled={loadingQuote || loadingConvert}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
