import { ActivityIndicator, Text, View } from "react-native";

import { PrimaryButton, SectionCard } from "@/src/components/ui";
import type { ConversionDto } from "@/src/lib/contracts";
import { formatUsd, prettifyStatus } from "@/src/lib/format";

import type { ProgressTone } from "./progressMetrics";
import { getRetryRecoveryCopy } from "./retryRecovery";
import { StatusVisual } from "./StatusVisual";

function getVisualTone(tone: ProgressTone) {
  if (tone === "good") return "good";
  if (tone === "warn") return "warn";
  if (tone === "bad") return "bad";

  return "processing";
}

export function ConversionHeroCard({
  loading,
  conversion,
  headline,
  percent,
  tone,
  eta,
  requiresAction,
  error,
  onRefresh,
  onGoHome,
  onLinkBank,
  onViewReceipt,
  onStartAnother,
}: {
  loading: boolean;
  conversion: ConversionDto | null | undefined;
  headline: string;
  percent: number;
  tone: ProgressTone;
  eta: string | null;
  requiresAction: boolean;
  error?: string | null;
  onRefresh: () => void;
  onGoHome: () => void;
  onLinkBank: () => void;
  onViewReceipt: () => void;
  onStartAnother: () => void;
}) {
  const safePercent = Math.max(0, Math.min(100, Math.round(percent)));
  const isFailed = Boolean(conversion?.failureReason) || conversion?.status === "FAILED";
  const canViewReceipt = Boolean(conversion?.isTerminal) && !isFailed && Boolean(conversion?.id);
  const retryRecovery = getRetryRecoveryCopy(conversion);

  if (loading && !conversion) {
    return (
      <SectionCard style={{ marginTop: 12 }}>
        <View style={{ paddingVertical: 12, alignItems: "center" }}>
          <ActivityIndicator />
          <Text style={{ marginTop: 8, opacity: 0.75 }}>Loading conversion status…</Text>
        </View>
      </SectionCard>
    );
  }

  return (
    <SectionCard style={{ marginTop: 12 }}>
      <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
        <StatusVisual tone={getVisualTone(tone)} size={34} />

        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 20, fontWeight: "900" }}>{headline}</Text>

          {!!conversion?.displaySubtitle ? (
            <Text style={{ marginTop: 6, opacity: 0.78, lineHeight: 20 }}>
              {conversion.displaySubtitle}
            </Text>
          ) : null}

          <Text style={{ marginTop: 8, opacity: 0.72 }}>{safePercent}% complete</Text>
        </View>
      </View>

      <View
        style={{
          marginTop: 14,
          height: 8,
          borderRadius: 999,
          backgroundColor: "#222",
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${safePercent}%`,
            height: "100%",
            backgroundColor: "#fff",
          }}
        />
      </View>

      {!isFailed ? (
        <SectionCard style={{ marginTop: 14 }}>
          <Text style={{ fontWeight: "800" }}>
            {requiresAction ? "Action required" : "Estimated completion"}
          </Text>

          <Text style={{ marginTop: 6, opacity: 0.78, lineHeight: 20 }}>
            {requiresAction
              ? "Link a bank account to continue this cashout."
              : (eta ?? "Calculating…")}
          </Text>
        </SectionCard>
      ) : null}

      <View style={{ marginTop: 14 }}>
        <Text style={{ opacity: 0.82 }}>Source: {formatUsd(conversion?.sourceAmount?.cents)}</Text>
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

      {retryRecovery ? (
        <SectionCard style={{ marginTop: 14 }}>
          <Text style={{ fontWeight: "800" }}>{retryRecovery.title}</Text>
          <Text style={{ marginTop: 6, opacity: 0.8, lineHeight: 20 }}>
            {retryRecovery.message}
          </Text>

          {!!conversion?.failureReason ? (
            <Text style={{ marginTop: 10, opacity: 0.68, lineHeight: 20 }}>
              Reason: {conversion.failureReason}
            </Text>
          ) : null}

          <PrimaryButton
            label={retryRecovery.primaryLabel}
            onPress={onStartAnother}
            style={{ marginTop: 14 }}
          />
        </SectionCard>
      ) : null}

      {!!error ? <Text style={{ marginTop: 12, opacity: 0.75 }}>{error}</Text> : null}

      {requiresAction && !conversion?.isTerminal ? (
        <PrimaryButton
          label="Link bank to continue"
          onPress={onLinkBank}
          style={{ marginTop: 16 }}
        />
      ) : null}

      {canViewReceipt ? (
        <PrimaryButton label="Share receipt" onPress={onViewReceipt} style={{ marginTop: 12 }} />
      ) : null}

      <View style={{ flexDirection: "row", gap: 10, marginTop: 14 }}>
        <PrimaryButton label="Refresh" onPress={onRefresh} style={{ flex: 1 }} />
        <PrimaryButton label="Home" onPress={onGoHome} style={{ flex: 1 }} />
      </View>
    </SectionCard>
  );
}
