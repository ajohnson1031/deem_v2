import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, ScrollView, View } from "react-native";

import { shareReceiptText } from "@/src/features/conversions";
import { useConversionTimeline } from "@/src/hooks/useConversionTimeline";
import { ReceiptScenario } from "@/src/scenarios";
import { createReceiptModel } from "@/src/screens/receipt";
import { useAuth } from "@/src/state/auth";

export default function ReceiptScreen() {
  const [receiptCopied, setReceiptCopied] = useState(false);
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
        receiptCopied,
      }),
    [conversion, conversionId, error, loading, receiptCopied, timeline],
  );

  async function onShareReceipt() {
    try {
      await shareReceiptText({
        conversion,
        bankLabel: model.summary?.bankLabel ?? null,
      });

      setReceiptCopied(true);

      setTimeout(() => {
        setReceiptCopied(false);
      }, 2500);
    } catch (e: any) {
      Alert.alert("Share failed", e?.message ?? "Unable to share receipt.");
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: 24,
          flexGrow: 1,
        }}
      >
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
      </ScrollView>
    </View>
  );
}
