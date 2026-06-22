import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo } from "react";
import { ActivityIndicator, FlatList, ScrollView, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useConversionTimeline } from "@/src/hooks/useConversionTimeline";
import { useAuth } from "@/src/state/auth";

import { FeedbackBanner, PrimaryButton, ScreenHeader, SectionCard } from "@/src/components/ui";
import {
  MostRecentUpdateCard,
  ProgressBar,
  StepRow,
  TimelineCard,
  buildProgressSteps,
  estimateRemainingMs,
  formatDurationMs,
  formatUsd,
  prettifyStatus,
} from "@/src/features/conversions";

export default function ConversionStatusScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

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

  const steps = useMemo(() => buildProgressSteps(conversion, timeline), [conversion, timeline]);

  const percent =
    typeof conversion?.processingPercent === "number" ? conversion.processingPercent : 0;

  const isFailed = Boolean(conversion?.failureReason) || conversion?.status === "FAILED";

  const mostRecentEvent = useMemo(() => {
    if (!timeline.length) return null;
    return timeline[timeline.length - 1];
  }, [timeline]);

  const remainingMs = useMemo(
    () =>
      estimateRemainingMs(
        conversion?.processingPercent,
        conversion?.createdAt,
        conversion?.isTerminal,
      ),
    [conversion?.processingPercent, conversion?.createdAt, conversion?.isTerminal],
  );

  const canViewReceipt = Boolean(conversion?.isTerminal) && !isFailed && Boolean(conversion?.id);

  const showStartedBanner = params.started === "1";
  const showBankLinkedBanner = params.bankLinked === "1";

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: insets.bottom + 28,
          flexGrow: 1,
        }}
      >
        <ScreenHeader title="Conversion" />

        {showStartedBanner ? (
          <View style={{ marginTop: 12 }}>
            <FeedbackBanner
              title="Conversion started"
              message="Your quote was accepted and processing has begun. You can follow each step below in real time."
              tone="success"
            />
          </View>
        ) : null}

        {showBankLinkedBanner ? (
          <View style={{ marginTop: 12 }}>
            <FeedbackBanner
              title="Bank linked and payout resumed"
              message="Your bank account is attached and the payout flow has continued automatically."
              tone="success"
            />
          </View>
        ) : null}

        <SectionCard style={{ marginTop: 12 }}>
          {loading && !conversion ? (
            <View style={{ paddingVertical: 12, alignItems: "center" }}>
              <ActivityIndicator />
              <Text style={{ marginTop: 8, opacity: 0.75 }}>Loading conversion status…</Text>
            </View>
          ) : (
            <>
              <Text style={{ fontSize: 20, fontWeight: "800" }}>
                {conversion?.displayStatus ?? "Processing"}
              </Text>

              {!!conversion?.displaySubtitle ? (
                <Text
                  style={{
                    marginTop: 6,
                    opacity: 0.78,
                    lineHeight: 20,
                  }}
                >
                  {conversion.displaySubtitle}
                </Text>
              ) : null}

              <ProgressBar percent={percent} />

              <SectionCard style={{ marginTop: 12 }}>
                <Text style={{ fontWeight: "800" }}>Estimated time</Text>
                <Text style={{ marginTop: 6, opacity: 0.78 }}>
                  {conversion?.isTerminal
                    ? "Complete"
                    : conversion?.requiresBank
                      ? "Waiting on bank link"
                      : formatDurationMs(remainingMs)}
                </Text>
                <Text style={{ marginTop: 6, opacity: 0.6, fontSize: 12 }}>
                  This is a simple estimate based on elapsed time and current progress.
                </Text>
              </SectionCard>

              <View style={{ marginTop: 14 }}>
                <Text style={{ opacity: 0.82 }}>
                  Source: {formatUsd(conversion?.sourceAmount?.cents)}
                </Text>
                <Text style={{ opacity: 0.82, marginTop: 4 }}>
                  Fees: {formatUsd(conversion?.fees?.cents)}
                </Text>
                <Text style={{ opacity: 0.82, marginTop: 4 }}>
                  Net: {formatUsd(conversion?.netAmount?.cents)}
                </Text>
                <Text style={{ opacity: 0.82, marginTop: 4 }}>
                  XRP: {typeof conversion?.xrpAmount === "number" ? conversion.xrpAmount : "—"}
                </Text>
                <Text style={{ opacity: 0.62, marginTop: 8, fontSize: 12 }}>
                  Internal status: {prettifyStatus(conversion?.status)}
                </Text>
              </View>

              {!!conversion?.failureReason ? (
                <SectionCard style={{ marginTop: 14 }}>
                  <Text style={{ fontWeight: "800" }}>What happened</Text>
                  <Text style={{ marginTop: 6, opacity: 0.8 }}>{conversion.failureReason}</Text>
                </SectionCard>
              ) : null}

              {!!error ? <Text style={{ marginTop: 12, opacity: 0.75 }}>{error}</Text> : null}

              {conversion?.requiresBank && !conversion?.isTerminal ? (
                <PrimaryButton
                  label="Link bank to continue"
                  onPress={() =>
                    router.push({
                      pathname: "/(app)/bank/link",
                      params: { conversionId },
                    })
                  }
                  style={{ marginTop: 16 }}
                />
              ) : null}

              {canViewReceipt ? (
                <PrimaryButton
                  label="View receipt"
                  onPress={() =>
                    router.replace({
                      pathname: "/(app)/receipt/[id]",
                      params: { id: conversion?.id ?? "" },
                    })
                  }
                  style={{ marginTop: 12 }}
                />
              ) : null}

              <View style={{ flexDirection: "row", gap: 10, marginTop: 14 }}>
                <PrimaryButton label="Refresh" onPress={refresh} style={{ flex: 1 }} />

                <PrimaryButton
                  label="Home"
                  onPress={() => router.replace("/(app)")}
                  style={{ flex: 1 }}
                />
              </View>
            </>
          )}
        </SectionCard>

        {mostRecentEvent ? <MostRecentUpdateCard event={mostRecentEvent} /> : null}

        <SectionCard style={{ marginTop: 16 }}>
          <Text style={{ fontSize: 17, fontWeight: "800" }}>Processing steps</Text>
          <Text
            style={{
              marginTop: 6,
              opacity: 0.72,
              lineHeight: 20,
            }}
          >
            These update automatically as your conversion moves through each stage.
          </Text>

          <View style={{ marginTop: 14 }}>
            {steps.map((step) => (
              <StepRow key={step.key} step={step} />
            ))}
          </View>
        </SectionCard>

        <SectionCard style={{ marginTop: 16 }}>
          <Text style={{ fontSize: 17, fontWeight: "800" }}>Updates</Text>
          <Text
            style={{
              marginTop: 6,
              opacity: 0.72,
              lineHeight: 20,
            }}
          >
            Clear, user-friendly updates with raw details available when needed.
          </Text>

          <FlatList
            scrollEnabled={false}
            style={{ marginTop: 14 }}
            data={[...timeline].reverse()}
            keyExtractor={(item, index) => `${item.id ?? item.at}-${index}`}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            renderItem={({ item }) => <TimelineCard event={item} />}
            ListEmptyComponent={
              <View style={{ paddingVertical: 12, alignItems: "center" }}>
                <Text style={{ opacity: 0.7 }}>No updates yet.</Text>
              </View>
            }
          />
        </SectionCard>

        {!loading && conversion?.isTerminal && !isFailed ? (
          <PrimaryButton
            label="Done"
            onPress={() =>
              router.replace({
                pathname: "/(app)/receipt/[id]",
                params: { id: conversion?.id ?? "" },
              })
            }
            style={{ marginTop: 16 }}
          />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
