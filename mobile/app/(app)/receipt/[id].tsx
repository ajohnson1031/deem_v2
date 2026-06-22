import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { FeedbackBanner, ScreenHeader } from "@/src/components/ui";
import {
  ConversionStateCard,
  ReceiptSummaryCard,
  shareReceiptText,
} from "@/src/features/conversions";
import { useConversionTimeline } from "@/src/hooks/useConversionTimeline";
import type { ConversionTimelineItem } from "@/src/lib/contracts";
import { useAuth } from "@/src/state/auth";

function findBankLabelFromTimeline(timeline: ConversionTimelineItem[]) {
  const bankEvent = [...timeline].reverse().find((event) => event?.kind === "bank");

  if (!bankEvent) return null;
  if (bankEvent.displayLabel) return bankEvent.displayLabel;
  if (bankEvent.bankLabel) return bankEvent.bankLabel;
  if (bankEvent.masked) return `•••• ${bankEvent.masked}`;

  return "Linked bank account";
}

export default function ReceiptScreen() {
  const [receiptCopied, setReceiptCopied] = useState<boolean>(false);
  const router = useRouter();
  const insets = useSafeAreaInsets();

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
  const timeline = data?.timeline ?? [];
  const bankLabel = findBankLabelFromTimeline(timeline);

  const isSuccessfulTerminal =
    Boolean(conversion?.isTerminal) &&
    !conversion?.failureReason &&
    conversion?.status !== "FAILED";

  async function onShareReceipt() {
    try {
      await shareReceiptText({
        conversion,
        bankLabel,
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
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: insets.bottom + 28,
          flexGrow: 1,
        }}
      >
        <ScreenHeader
          title="Receipt"
          subtitle={
            isSuccessfulTerminal
              ? "Your conversion has finished processing."
              : "Here is the latest available summary for this conversion."
          }
        />

        {isSuccessfulTerminal ? (
          <View style={{ marginTop: 16 }}>
            <FeedbackBanner
              title="Conversion complete"
              message="Your gift card conversion completed successfully."
              tone="success"
            />
          </View>
        ) : null}

        {!conversionId ? (
          <ConversionStateCard
            title="Missing receipt"
            message="We couldn’t find a conversion ID for this receipt."
            tone="warn"
            primaryLabel="Go home"
            onPrimary={() => router.replace("/(app)")}
          />
        ) : !loading && error && !conversion ? (
          <ConversionStateCard
            title="Unable to load receipt"
            message={error}
            tone="bad"
            primaryLabel="Try again"
            onPrimary={refresh}
            secondaryLabel="Go home"
            onSecondary={() => router.replace("/(app)")}
          />
        ) : !loading && !conversion ? (
          <ConversionStateCard
            title="Receipt unavailable"
            message="This receipt could not be found or is no longer available."
            tone="warn"
            primaryLabel="Go home"
            onPrimary={() => router.replace("/(app)")}
          />
        ) : (
          <ReceiptSummaryCard
            loading={loading}
            conversion={conversion}
            bankLabel={bankLabel}
            error={error}
            receiptCopied={receiptCopied}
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
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
