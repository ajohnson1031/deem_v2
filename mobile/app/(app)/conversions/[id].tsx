import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo } from "react";
import { FlatList, ScrollView, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { FeedbackBanner, PrimaryButton, ScreenHeader, SectionCard } from "@/src/components/ui";
import { useConversionTimeline } from "@/src/hooks/useConversionTimeline";
import { useAuth } from "@/src/state/auth";

import {
  ConversionHeroCard,
  ConversionStateCard,
  MostRecentUpdateCard,
  StepRow,
  TimelineCard,
  buildProgressSteps,
  getProgressEta,
  getProgressHeadline,
  getProgressPercent,
  getProgressTone,
  requiresUserAction,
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

  const mostRecentEvent = useMemo(() => {
    if (!timeline.length) return null;
    return timeline[timeline.length - 1];
  }, [timeline]);

  const progressPercent = getProgressPercent(conversion);
  const progressHeadline = getProgressHeadline(conversion, timeline);
  const progressTone = getProgressTone(conversion, timeline);
  const progressEta = getProgressEta(conversion, timeline);
  const needsAction = requiresUserAction(conversion, timeline);

  const isFailed = Boolean(conversion?.failureReason) || conversion?.status === "FAILED";

  const showStartedBanner = params.started === "1";
  const showBankLinkedBanner = params.bankLinked === "1";
  const hasRenderableConversion = Boolean(conversionId && conversion);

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

        {!conversionId ? (
          <ConversionStateCard
            title="Missing conversion"
            message="We couldn’t find a conversion ID for this screen."
            tone="warn"
            primaryLabel="Go home"
            onPrimary={() => router.replace("/(app)")}
          />
        ) : !loading && error && !conversion ? (
          <ConversionStateCard
            title="Unable to load conversion"
            message={error}
            tone="bad"
            primaryLabel="Try again"
            onPrimary={refresh}
            secondaryLabel="Go home"
            onSecondary={() => router.replace("/(app)")}
          />
        ) : !loading && !conversion ? (
          <ConversionStateCard
            title="Conversion unavailable"
            message="This conversion could not be found or is no longer available."
            tone="warn"
            primaryLabel="Go home"
            onPrimary={() => router.replace("/(app)")}
          />
        ) : (
          <ConversionHeroCard
            loading={loading}
            conversion={conversion}
            headline={progressHeadline}
            percent={progressPercent}
            tone={progressTone}
            eta={progressEta}
            requiresAction={needsAction}
            error={error}
            onRefresh={refresh}
            onGoHome={() => router.replace("/(app)")}
            onLinkBank={() =>
              router.push({
                pathname: "/(app)/bank/link",
                params: { conversionId },
              })
            }
            onViewReceipt={() =>
              router.replace({
                pathname: "/(app)/receipt/[id]",
                params: { id: conversion?.id ?? "" },
              })
            }
          />
        )}

        {hasRenderableConversion ? (
          <>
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

            {mostRecentEvent ? <MostRecentUpdateCard event={mostRecentEvent} /> : null}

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
                  <ConversionStateCard
                    title="No updates yet"
                    message="Processing updates will appear here as this conversion moves through each stage."
                    tone="neutral"
                  />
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
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
