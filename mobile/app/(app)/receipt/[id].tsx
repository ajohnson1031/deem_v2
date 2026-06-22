import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, ScrollView, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { FeedbackBanner, ScreenHeader } from "@/src/components/ui";
import { ReceiptSummaryCard } from "@/src/features/conversions";
import { useConversionTimeline } from "@/src/hooks/useConversionTimeline";
import type { ConversionTimelineItem } from "@/src/lib/contracts";
import { useAuth } from "@/src/state/auth";
import { shareReceiptText } from "@/src/features/conversions";
function findBankLabelFromTimeline(timeline: ConversionTimelineItem[]) {
  const bankEvent = [...timeline].reverse().find((event) => event?.kind === "bank");

  if (!bankEvent) return null;
  if (bankEvent.displayLabel) return bankEvent.displayLabel;
  if (bankEvent.bankLabel) return bankEvent.bankLabel;
  if (bankEvent.masked) return `•••• ${bankEvent.masked}`;

  return "Linked bank account";
}

export default function ReceiptScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const params = useLocalSearchParams<{ id?: string }>();
  const conversionId = params.id ?? "";
  const { token } = useAuth();

  const { data, loading, error } = useConversionTimeline({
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
      const result = await shareReceiptText({
        conversion,
        bankLabel,
      });

      Alert.alert(
        "Receipt copied",
        result.canOpenNativeShare
          ? "Receipt details were copied. Native sharing can be added next with a file-based receipt."
          : "Receipt details were copied to your clipboard.",
      );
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

        <ReceiptSummaryCard
          loading={loading}
          conversion={conversion}
          bankLabel={bankLabel}
          error={error}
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
    </SafeAreaView>
  );
}
