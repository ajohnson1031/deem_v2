import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Alert, View } from "react-native";

import { completeBankLink, createPayout, startBankLink } from "@/src/api";
import { ScrollableScreen } from "@/src/layout";
import { getAppErrorCopy } from "@/src/lib/errors";
import { BankLinkScenario } from "@/src/scenarios";
import { createBankLinkModel } from "@/src/screens/bankLink";
import { useAuth } from "@/src/state/auth";

export default function LinkBankScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    conversionId?: string;
    returnToQuote?: string;
    giftCardId?: string;
    amountCents?: string;
  }>();

  const { token } = useAuth();

  const [linkToken, setLinkToken] = useState<string | null>(null);
  const [loadingStart, setLoadingStart] = useState(false);
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      if (!token) return;

      setLoadingStart(true);

      try {
        const res = await startBankLink({ token });

        if (!cancelled) {
          setLinkToken(res.linkToken);
        }
      } catch (e: any) {
        if (!cancelled) {
          const copy = getAppErrorCopy(e, "Link start failed");
          Alert.alert(copy.title, copy.message);
        }
      } finally {
        if (!cancelled) {
          setLoadingStart(false);
        }
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [token]);

  const model = useMemo(
    () =>
      createBankLinkModel({
        conversionId: params.conversionId,
        returnToQuote: params.returnToQuote,
        linkToken,
        loadingStart,
        loadingComplete,
        completed,
      }),
    [
      completed,
      linkToken,
      loadingComplete,
      loadingStart,
      params.conversionId,
      params.returnToQuote,
    ],
  );

  async function onComplete() {
    if (!token) return;

    setLoadingComplete(true);

    try {
      const res = await completeBankLink({ token });
      const bankId = res.bankAccount.id;

      setCompleted(true);

      if (params.conversionId) {
        await createPayout({
          token,
          body: {
            conversionId: params.conversionId,
            bankAccountId: bankId,
          },
        });

        router.replace({
          pathname: "/(app)/conversions/[id]",
          params: {
            id: params.conversionId,
            bankLinked: "1",
          },
        });

        return;
      }

      if (params.returnToQuote === "1") {
        router.replace({
          pathname: "/(app)/quote-confirm",
          params: {
            giftCardId: params.giftCardId ?? "",
            prefillCents: params.amountCents ?? "",
            refreshBanks: "1",
            bankLinked: "1",
          },
        });

        return;
      }

      router.back();
    } catch (e: any) {
      const copy = getAppErrorCopy(e, "Link failed");
      Alert.alert(copy.title, copy.message);
    } finally {
      setLoadingComplete(false);
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollableScreen>
        <BankLinkScenario model={model} onComplete={onComplete} onCancel={() => router.back()} />
      </ScrollableScreen>
    </View>
  );
}
