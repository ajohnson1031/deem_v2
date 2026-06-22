import { ActivityIndicator, Text, View } from "react-native";

import { PrimaryButton, SectionCard } from "@/src/components/ui";
import type { ConversionDto } from "@/src/lib/contracts";
import { formatDateTime, formatUsd, prettifyStatus } from "@/src/lib/format";

import { StatusVisual } from "./StatusVisual";

function ReceiptRow({ label, value }: { label: string; value: string }) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 12,
        marginTop: 10,
      }}
    >
      <Text style={{ opacity: 0.68, flex: 1 }}>{label}</Text>
      <Text style={{ fontWeight: "800", flex: 1, textAlign: "right" }}>{value}</Text>
    </View>
  );
}

export function ReceiptSummaryCard({
  loading,
  conversion,
  bankLabel,
  error,
  receiptCopied,
  onHome,
  onBackToStatus,
  onStartAnother,
  onShareReceipt,
}: {
  loading: boolean;
  conversion: ConversionDto | null | undefined;
  bankLabel: string | null;
  error?: string | null;
  receiptCopied: boolean;
  onHome: () => void;
  onBackToStatus: () => void;
  onStartAnother: () => void;
  onShareReceipt: () => void;
}) {
  const isFailed = Boolean(conversion?.failureReason) || conversion?.status === "FAILED";
  const isComplete = Boolean(conversion?.isTerminal) && !isFailed;

  if (loading && !conversion) {
    return (
      <SectionCard style={{ marginTop: 16 }}>
        <View style={{ paddingVertical: 12, alignItems: "center" }}>
          <ActivityIndicator />
          <Text style={{ marginTop: 8, opacity: 0.75 }}>Loading receipt…</Text>
        </View>
      </SectionCard>
    );
  }

  return (
    <SectionCard style={{ marginTop: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
        <StatusVisual tone={isFailed ? "bad" : isComplete ? "good" : "neutral"} size={36} />

        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 22, fontWeight: "900" }}>
            {isFailed
              ? "Conversion failed"
              : isComplete
                ? "Conversion complete"
                : "Conversion summary"}
          </Text>

          <Text style={{ marginTop: 6, opacity: 0.75, lineHeight: 20 }}>
            {isFailed
              ? "This conversion did not finish successfully."
              : isComplete
                ? "Your conversion has finished. Review the final amounts and payout destination below."
                : "This receipt reflects the latest available conversion details."}
          </Text>
        </View>
      </View>

      <SectionCard style={{ marginTop: 16 }}>
        <Text style={{ fontWeight: "900" }}>Final payout summary</Text>

        <ReceiptRow label="Source" value={formatUsd(conversion?.sourceAmount?.cents)} />
        <ReceiptRow label="Fees" value={formatUsd(conversion?.fees?.cents)} />
        <ReceiptRow label="Net" value={formatUsd(conversion?.netAmount?.cents)} />
        <ReceiptRow
          label="XRP"
          value={typeof conversion?.xrpAmount === "number" ? String(conversion.xrpAmount) : "—"}
        />
        <ReceiptRow label="Destination" value={bankLabel ?? "Not attached"} />
      </SectionCard>

      <SectionCard style={{ marginTop: 14 }}>
        <Text style={{ fontWeight: "900" }}>Receipt details</Text>

        <ReceiptRow label="Receipt ID" value={conversion?.id ?? "—"} />
        <ReceiptRow label="Status" value={prettifyStatus(conversion?.status)} />
        <ReceiptRow label="Created" value={formatDateTime(conversion?.createdAt)} />
        <ReceiptRow label="Updated" value={formatDateTime(conversion?.updatedAt)} />
      </SectionCard>

      {!!conversion?.failureReason ? (
        <SectionCard style={{ marginTop: 14 }}>
          <Text style={{ fontWeight: "900" }}>What happened</Text>
          <Text style={{ marginTop: 8, opacity: 0.8 }}>{conversion.failureReason}</Text>
        </SectionCard>
      ) : null}

      {!!error ? <Text style={{ marginTop: 14, opacity: 0.75 }}>{error}</Text> : null}

      <PrimaryButton
        label={receiptCopied ? "Copied" : "Share receipt"}
        onPress={onShareReceipt}
        style={{ marginTop: 16 }}
      />

      {receiptCopied ? (
        <View
          style={{
            marginTop: 10,
            padding: 12,
            borderWidth: 1,
            borderColor: "#333",
            borderRadius: 12,
          }}
        >
          <Text
            style={{
              fontWeight: "800",
            }}
          >
            Receipt copied
          </Text>

          <Text
            style={{
              marginTop: 4,
              opacity: 0.75,
            }}
          >
            Receipt details have been copied to your clipboard.
          </Text>
        </View>
      ) : null}

      <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
        <PrimaryButton label="Home" onPress={onHome} style={{ flex: 1 }} />
        <PrimaryButton label="Status" onPress={onBackToStatus} style={{ flex: 1 }} />
      </View>

      <PrimaryButton
        label="Start another conversion"
        onPress={onStartAnother}
        style={{ marginTop: 12 }}
      />
    </SectionCard>
  );
}
