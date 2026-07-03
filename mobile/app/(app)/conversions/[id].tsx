import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo } from "react";
import { ScrollView, View } from "react-native";

import { useConversionTimeline } from "@/src/hooks/useConversionTimeline";
import { ConversionDetailScenario } from "@/src/scenarios";
import { createConversionDetailModel } from "@/src/screens/conversionDetail";
import { useAuth } from "@/src/state/auth";

export default function ConversionStatusScreen() {
  const router = useRouter();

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
      }),
    [conversion, conversionId, error, loading, params.bankLinked, params.started, timeline],
  );

  function goHome() {
    router.replace("/(app)");
  }

  function viewReceipt() {
    router.replace({
      pathname: "/(app)/receipt/[id]",
      params: {
        id: conversion?.id ?? conversionId,
      },
    });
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
          onViewReceipt={viewReceipt}
        />
      </ScrollView>
    </View>
  );
}
