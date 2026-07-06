import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, View } from "react-native";

import { shareReceiptText } from "@/src/features/conversions";
import { useConversionTimeline } from "@/src/hooks/useConversionTimeline";
import { ScrollableScreen } from "@/src/layout";
import { ReceiptScenario } from "@/src/scenarios";
import { createReceiptModel, type ReceiptShareStatus } from "@/src/screens/receipt";
import { useAuth } from "@/src/state/auth";

export default function ReceiptScreen() {
  const [receiptShareStatus, setReceiptShareStatus] = useState<ReceiptShareStatus>("idle");
  const router = useRouter();

  const params = useLocalSearchParams<{ id?: string }>();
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
      createReceiptModel({
        conversionId,
        conversion,
        timeline,
        loading,
        error,
        receiptShareStatus,
      }),
    [conversion, conversionId, error, loading, receiptShareStatus, timeline],
  );

  async function onShareReceipt() {
    if (receiptShareStatus === "sharing") {
      return;
    }

    setReceiptShareStatus("sharing");

    try {
      const result = await shareReceiptText({
        conversion,
        bankLabel: model.summary?.bankLabel ?? null,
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

  return (
    <View style={{ flex: 1 }}>
      <ScrollableScreen>
        <ReceiptScenario
          model={model}
          onRefresh={refresh}
          onHome={() => router.replace("/(app)")}
          onBackToStatus={() =>
            router.replace({
              pathname: "/(app)/conversions/[id]",
              params: { id: conversionId },
            })
          }
          onStartAnother={() => router.replace("/(app)/add-card")}
          onShareReceipt={onShareReceipt}
        />
      </ScrollableScreen>
    </View>
  );
}
