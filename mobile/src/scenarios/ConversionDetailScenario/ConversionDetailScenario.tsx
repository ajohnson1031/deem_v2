import { Check, ChevronLeft, Clock, Lock, Share, XCircle } from "lucide-react-native";
import { ActivityIndicator, Pressable, View } from "react-native";

import {
  ConversionStateCard,
  MaskedNumberRow,
  ProviderMark,
  StatusPill,
  type ConversionPillTone,
  type ProgressStep,
} from "@/src/features/conversions";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";
import type {
  ConversionDetailBanner,
  ConversionDetailModel,
  ConversionDetailSummaryRow,
} from "@/src/screens/conversionDetail";

import type { ConversionDetailScenarioProps } from "./ConversionDetailScenario.types";

const ink = "#0F172A";
const secondary = "#64748B";
const muted = "#94A3B8";
const border = "#E3E6EB";
const divider = "#E2E8F0";
const amber = "#B45309";
const amberTint = "#FFF7ED";

function bannerBadgeTone(tone: ConversionDetailBanner["tone"]) {
  if (tone === "success") return "success";
  if (tone === "warning") return "warning";
  if (tone === "error") return "error";

  return "info";
}

function Banner({ banner }: { banner: ConversionDetailBanner }) {
  return (
    <Surface variant="secondary" padding="md" radius="xl" border="default" gap="sm">
      <Inline align="center" justify="space-between" gap="md">
        <Text variant="label" style={{ flex: 1 }}>
          {banner.title}
        </Text>

        <Badge tone={bannerBadgeTone(banner.tone)}>{banner.tone}</Badge>
      </Inline>

      <Text variant="bodySmall" color="secondary">
        {banner.message}
      </Text>
    </Surface>
  );
}

function DetailHeader({ onBack }: { onBack: () => void }) {
  return (
    <Inline align="center" gap="sm">
      <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onBack} hitSlop={12}>
        <ChevronLeft size={22} strokeWidth={2.1} color={ink} />
      </Pressable>
      <Text variant="headingMedium">Conversion Details</Text>
    </Inline>
  );
}

function getDetailPill(
  model: ConversionDetailModel,
): { label: string; tone: ConversionPillTone } | null {
  if (model.complete) return { label: "Completed", tone: "success" };
  if (model.flags.isFailed) return { label: "Failed", tone: "attention" };
  if (model.hero?.requiresAction) return { label: "Action needed", tone: "action" };
  if (model.hero) return { label: "Processing", tone: "processing" };

  return null;
}

function DetailHero({ model }: { model: ConversionDetailModel }) {
  const pill = getDetailPill(model);
  // Matches the Home cards: muted while still actively processing/blocked,
  // full opacity once terminal — whether that's a success or a failure.
  const muted = Boolean(model.hero) && !model.flags.isFailed;

  return (
    <Inline align="flex-start" justify="space-between" gap="md">
      <Inline align="center" gap="md" style={{ flex: 1, minWidth: 0 }}>
        <ProviderMark brand={model.provider.brand} size={42} muted={muted} />

        <Stack gap="xxs" style={{ flex: 1, minWidth: 0 }}>
          <MaskedNumberRow last4={model.provider.last4} />
          {model.heroSecondLine ? (
            <Text
              variant="label"
              numberOfLines={1}
              style={{ color: secondary, fontSize: 11.5, fontWeight: "600" }}
            >
              {model.heroSecondLine}
            </Text>
          ) : null}
        </Stack>
      </Inline>

      {pill ? <StatusPill label={pill.label} tone={pill.tone} fontSize={11.5} /> : null}
    </Inline>
  );
}

function ProgressBar({ percent }: { percent: number }) {
  const clamped = Math.max(0, Math.min(percent, 100));

  return (
    <View
      style={{
        height: 6,
        borderRadius: 999,
        backgroundColor: "rgba(100,116,139,0.14)",
        overflow: "hidden",
      }}
    >
      <View
        style={{
          height: "100%",
          width: `${clamped}%`,
          borderRadius: 999,
          backgroundColor: "#2563EB",
        }}
      />
    </View>
  );
}

function ProgressMeta({ percent, eta }: { percent: number; eta: string | null }) {
  return (
    <Inline align="center" justify="space-between">
      <Text variant="label" style={{ color: secondary, fontSize: 11, fontWeight: 500 }}>
        {Math.round(percent)}% complete
      </Text>
      <Text variant="label" style={{ color: secondary, fontSize: 11, fontWeight: 500 }}>
        {eta ? `ETA: ${eta}` : "—"}
      </Text>
    </Inline>
  );
}

function BlockedCard({ onLinkBank, onGoHome }: { onLinkBank: () => void; onGoHome: () => void }) {
  return (
    <Surface
      variant="elevated"
      padding="lg"
      radius="lg"
      border="none"
      style={{ borderRadius: 14, alignItems: "center", ...visualTokens.cards.subtleShadow }}
    >
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          backgroundColor: amberTint,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 16,
        }}
      >
        <Lock size={26} strokeWidth={2} color={amber} />
      </View>

      <Text variant="label" align="center" style={{ fontSize: 17, fontWeight: "800", color: ink }}>
        Link a bank account to continue
      </Text>

      <Text
        variant="label"
        align="center"
        style={{ fontSize: 13, color: secondary, lineHeight: 19.5, marginTop: 6 }}
      >
        This conversion is on hold — your card’s value has been captured, it just needs somewhere to
        go. Link a bank account and it’ll pick up right where it left off.
      </Text>

      <Button onPress={onLinkBank} fullWidth style={{ marginTop: 18 }}>
        Link Account
      </Button>
      <Button variant="secondary" onPress={onGoHome} fullWidth style={{ marginTop: 10 }}>
        Back to Home
      </Button>
    </Surface>
  );
}

function FailedCard({
  failureReason,
  onRetry,
  onGoHome,
  onContactSupport,
}: {
  failureReason: string | null;
  onRetry: () => void;
  onGoHome: () => void;
  onContactSupport: () => void;
}) {
  return (
    <Surface
      variant="elevated"
      padding="lg"
      radius="lg"
      border="none"
      style={{ borderRadius: 14, alignItems: "center", ...visualTokens.cards.subtleShadow }}
    >
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          backgroundColor: "#FEF2F2",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 16,
        }}
      >
        <XCircle size={26} strokeWidth={2} color="#EF4444" />
      </View>

      <Text variant="label" align="center" style={{ fontSize: 17, fontWeight: "800", color: ink }}>
        We couldn’t complete this conversion
      </Text>

      <Text
        variant="label"
        align="center"
        style={{ fontSize: 13, color: secondary, lineHeight: 19.5, marginTop: 6 }}
      >
        Your card balance wasn’t affected. You can try again, or come back to it later — it’ll stay
        here in Activity either way.
      </Text>

      {failureReason ? (
        <View
          style={{
            marginTop: 14,
            width: "100%",
            backgroundColor: "#F8FAFC",
            borderWidth: 1,
            borderColor: border,
            borderRadius: 8,
            paddingHorizontal: 10,
            paddingVertical: 8,
          }}
        >
          <Text
            variant="label"
            align="center"
            style={{ fontFamily: "monospace", fontSize: 10.5, color: muted }}
          >
            Reference: {failureReason}
          </Text>
        </View>
      ) : null}

      <Button onPress={onRetry} fullWidth style={{ marginTop: 18 }}>
        Try Again
      </Button>
      <Button variant="secondary" onPress={onGoHome} fullWidth style={{ marginTop: 10 }}>
        Back to Home
      </Button>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Contact Support"
        onPress={onContactSupport}
        style={{ marginTop: 16 }}
      >
        <Text variant="label" style={{ fontSize: 12, fontWeight: "700", color: "#079A94" }}>
          Contact Support
        </Text>
      </Pressable>
    </Surface>
  );
}

function SummaryCard({ title, rows }: { title: string; rows: ConversionDetailSummaryRow[] }) {
  return (
    <Stack gap="sm">
      <Text variant="label" style={{ fontSize: 13, fontWeight: "800", color: ink }}>
        {title}
      </Text>

      <Surface
        variant="elevated"
        padding="lg"
        radius="lg"
        border="none"
        style={{ borderRadius: 14, ...visualTokens.cards.subtleShadow }}
      >
        <Stack gap="none">
          {rows.map((row, index) => (
            <Inline
              key={row.label}
              align="center"
              justify="space-between"
              style={{
                paddingVertical: 11,
                borderBottomWidth: index === rows.length - 1 ? 0 : 1,
                borderBottomColor: divider,
              }}
            >
              <Text
                variant="label"
                style={{
                  color: secondary,
                  fontSize: row.emphasis ? 15 : 12.5,
                  fontWeight: row.emphasis ? "800" : "500",
                }}
              >
                {row.label}
              </Text>
              <Text
                variant="label"
                style={{
                  color: ink,
                  fontSize: row.emphasis ? 15 : 13,
                  fontWeight: row.emphasis ? "800" : "700",
                }}
              >
                {row.value}
              </Text>
            </Inline>
          ))}
        </Stack>
      </Surface>
    </Stack>
  );
}

function TimelineStepIcon({ state, failed }: { state: ProgressStep["state"]; failed: boolean }) {
  const size = 26;
  const base = {
    width: size,
    height: size,
    borderRadius: size / 2,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  };

  if (failed) {
    return (
      <View style={{ ...base, backgroundColor: "#FEF2F2" }}>
        <XCircle size={13} strokeWidth={2.5} color="#EF4444" />
      </View>
    );
  }

  if (state === "done") {
    return (
      <View style={{ ...base, backgroundColor: "#DCFCE7" }}>
        <Check size={13} strokeWidth={2.5} color="#16A34A" />
      </View>
    );
  }

  if (state === "current") {
    return (
      <View style={{ ...base, backgroundColor: "#EEF6FF" }}>
        <Clock size={12} strokeWidth={2.5} color="#2563EB" />
      </View>
    );
  }

  return (
    <View style={{ ...base, backgroundColor: "#F8FAFC", borderWidth: 1, borderColor: border }} />
  );
}

function TimelineStep({
  step,
  isLast,
  failed,
}: {
  step: ProgressStep;
  isLast: boolean;
  failed: boolean;
}) {
  const isPending = step.state === "pending";

  return (
    <Inline align="flex-start" gap="md">
      <View style={{ alignItems: "center" }}>
        <TimelineStepIcon state={step.state} failed={failed} />
        {!isLast ? (
          <View
            style={{
              width: 2,
              flex: 1,
              backgroundColor: divider,
              marginVertical: 2,
              minHeight: 22,
            }}
          />
        ) : null}
      </View>

      <View style={{ flex: 1, minWidth: 0, paddingBottom: isLast ? 0 : 20 }}>
        <Text
          variant="label"
          style={{ fontSize: 13, fontWeight: "700", color: isPending ? muted : ink }}
        >
          {step.title}
        </Text>
        {step.time ? (
          <Text variant="label" style={{ fontSize: 11, color: secondary, marginTop: 2 }}>
            {step.time}
          </Text>
        ) : null}
      </View>
    </Inline>
  );
}

function Timeline({
  title,
  steps,
  isFailed,
}: {
  title: string;
  steps: ProgressStep[];
  isFailed: boolean;
}) {
  return (
    <Stack gap="sm">
      <Text variant="label" style={{ fontSize: 13, fontWeight: "800", color: ink }}>
        {title}
      </Text>

      <Surface
        variant="elevated"
        padding="lg"
        radius="lg"
        border="default"
        style={{ borderRadius: 14, borderColor: border }}
      >
        <Stack gap="none">
          {steps.map((step, index) => (
            <TimelineStep
              key={step.key}
              step={step}
              isLast={index === steps.length - 1}
              failed={isFailed && step.state === "current"}
            />
          ))}
        </Stack>
      </Surface>
    </Stack>
  );
}

export function ConversionDetailScenario({
  model,
  onRefresh,
  onGoHome,
  onStartAnother,
  onLinkBank,
  onShareReceipt,
  onContactSupport,
}: ConversionDetailScenarioProps) {
  function onPrimaryAction() {
    if (model.actions.canLinkBank) {
      onLinkBank();
      return;
    }

    onRefresh();
  }

  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <DetailHeader onBack={onGoHome} />

      {model.banners.map((banner) => (
        <Banner key={`${banner.title}-${banner.message}`} banner={banner} />
      ))}

      {model.stateCard && model.flags.isFailed ? (
        <>
          <DetailHero model={model} />

          <FailedCard
            failureReason={model.failureReason}
            onRetry={onRefresh}
            onGoHome={onGoHome}
            onContactSupport={onContactSupport}
          />
        </>
      ) : model.stateCard ? (
        <ConversionStateCard
          title={model.stateCard.title}
          message={model.stateCard.message}
          tone={model.stateCard.tone}
          primaryLabel={model.stateCard.primaryLabel}
          onPrimary={model.stateCard.primaryLabel === "Try again" ? onRefresh : onGoHome}
          secondaryLabel={model.stateCard.secondaryLabel}
          onSecondary={model.stateCard.secondaryLabel ? onGoHome : undefined}
        />
      ) : model.complete ? (
        <>
          <DetailHero model={model} />

          <SummaryCard title={model.sections.summaryTitle} rows={model.summaryRows} />

          <Timeline title={model.sections.updatesTitle} steps={model.steps} isFailed={false} />

          <Button
            variant="secondary"
            onPress={onShareReceipt}
            disabled={!model.actions.canShareReceipt}
            loading={model.actions.isSharingReceipt}
            fullWidth
            leftAccessory={<Share size={16} strokeWidth={2} color={ink} />}
          >
            {model.actions.primaryLabel}
          </Button>
        </>
      ) : model.hero ? (
        <>
          {model.hero.loading ? (
            <Inline align="center" justify="center" gap="sm">
              <ActivityIndicator />
              <Text color="secondary">Loading conversion…</Text>
            </Inline>
          ) : (
            <>
              <DetailHero model={model} />

              {model.hero.requiresAction ? (
                <BlockedCard onLinkBank={onLinkBank} onGoHome={onGoHome} />
              ) : (
                <>
                  <ProgressBar percent={model.hero.percent} />
                  <ProgressMeta percent={model.hero.percent} eta={model.hero.eta} />
                </>
              )}

              <Timeline
                title={model.sections.updatesTitle}
                steps={model.steps}
                isFailed={model.flags.isFailed}
              />

              {model.hero.requiresAction ? null : (
                <>
                  <Button onPress={onPrimaryAction}>{model.actions.primaryLabel}</Button>

                  <Inline gap="md" wrap>
                    <Button variant="secondary" onPress={onGoHome} style={{ flexGrow: 1 }}>
                      {model.actions.secondaryLabel}
                    </Button>

                    <Button variant="secondary" onPress={onStartAnother} style={{ flexGrow: 1 }}>
                      {model.actions.tertiaryLabel}
                    </Button>
                  </Inline>
                </>
              )}
            </>
          )}
        </>
      ) : null}
    </Stack>
  );
}
