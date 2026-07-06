import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert } from "react-native";

import { createConversion } from "@/src/api";
import { ScrollableScreen } from "@/src/layout";
import { getAppErrorCopy } from "@/src/lib/errors";
import { ConfirmConversionScenario } from "@/src/scenarios";
import { createConfirmConversionModel } from "@/src/screens/confirmConversion";
import { useAuth } from "@/src/state/auth";

export default function ConfirmConversionScreen() {
  const router = useRouter();
  const { token } = useAuth();

  const params = useLocalSearchParams<{
    quoteId?: string;
    giftCardId?: string;
    amountCents?: string;
    xrpAmount?: string;
    bankAccountId?: string;
    bankLabel?: string;
  }>();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const quoteId = params.quoteId ?? "";
  const amountCents = params.amountCents ? parseInt(params.amountCents, 10) : 0;

  const model = useMemo(
    () =>
      createConfirmConversionModel({
        quoteId,
        giftCardId: params.giftCardId,
        amountCents,
        xrpAmount: params.xrpAmount,
        bankLabel: params.bankLabel,
        loading,
        error,
      }),
    [amountCents, error, loading, params.bankLabel, params.giftCardId, params.xrpAmount, quoteId],
  );

  async function onConfirm() {
    if (!token || !quoteId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await createConversion({
        token,
        body: {
          quoteId,
          ...(params.bankAccountId ? { bankAccountId: params.bankAccountId } : {}),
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
      setError(copy.message);
      Alert.alert(copy.title, copy.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollableScreen>
      <ConfirmConversionScenario model={model} onConfirm={onConfirm} onBack={() => router.back()} />
    </ScrollableScreen>
  );
}
