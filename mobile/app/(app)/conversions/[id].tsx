import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, View } from "react-native";

import { shareReceiptText } from "@/src/features/conversions";
import { useConversionTimeline } from "@/src/hooks/useConversionTimeline";
import { ScrollableScreen } from "@/src/layout";
import { ConversionDetailScenario } from "@/src/scenarios";
import {
  createConversionDetailModel,
  findBankLabelFromTimeline,
  type ReceiptShareStatus,
} from "@/src/screens/conversionDetail";
import { useAuth } from "@/src/state/auth";

export default function ConversionStatusScreen() {
  const router = useRouter();
  const [receiptShareStatus, setReceiptShareStatus] = useState<ReceiptShareStatus>("idle");

  const params = useLocalSearchParams<{
    id?: string;
    started?: string;
    bankLinked?: string;
  }>();

  const conversionId = params.id ?? "";
  const { token } = useAuth();

  const { data, loading, error, refresh } = useConversionTimeline({
    token: token ?? "",
    conversionId,
    enabled: Boolean(token && conversionId),
    intervalMs: 1500,
  });

  const conversion = data?.conversion;
  const timeline = useMemo(() => data?.timeline ?? [], [data?.timeline]);

  const model = useMemo(
    () =>
      createConversionDetailModel({
        conversionId,
        conversion,
        timeline,
        loading,
        error,
        showStartedBanner: params.started === "1",
        showBankLinkedBanner: params.bankLinked === "1",
        receiptShareStatus,
      }),
    [
      conversion,
      conversionId,
      error,
      loading,
      params.bankLinked,
      params.started,
      receiptShareStatus,
      timeline,
    ],
  );

  function goHome() {
    router.replace("/(app)");
  }

  async function shareReceipt() {
    if (receiptShareStatus === "sharing") return;

    setReceiptShareStatus("sharing");

    try {
      const result = await shareReceiptText({
        conversion,
        bankLabel: findBankLabelFromTimeline(timeline),
      });

      if (result.status === "dismissed") {
        setReceiptShareStatus("idle");
        return;
      }

      setReceiptShareStatus(result.status);

      setTimeout(() => {
        setReceiptShareStatus("idle");
      }, 2500);
    } catch (e: any) {
      setReceiptShareStatus("idle");
      Alert.alert("Share failed", e?.message ?? "Unable to share receipt.");
    }
  }

  function contactSupport() {
    Alert.alert("Coming soon", "Contact Support will be connected in a later PR.");
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollableScreen>
        <ConversionDetailScenario
          model={model}
          onRefresh={refresh}
          onGoHome={goHome}
          onStartAnother={() => router.replace("/(app)/add-card")}
          onLinkBank={() =>
            router.push({
              pathname: "/(app)/bank/link",
              params: { conversionId },
            })
          }
          onShareReceipt={shareReceipt}
          onContactSupport={contactSupport}
        />
      </ScrollableScreen>
    </View>
  );
}
