import { ActivityIndicator, View } from "react-native";
import { Check, CheckCircle2, Clock, Landmark, XCircle } from "lucide-react-native";

import { Button, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";
import type {
  WithdrawalDetailModel,
  WithdrawalDetailRow,
  WithdrawalStep,
} from "@/src/screens/withdrawalDetail";

import type { WithdrawalDetailScenarioProps } from "./WithdrawalDetailScenario.types";

const ink = "#0F172A";
const secondary = "#64748B";
const border = "#E3E6EB";
const divider = "#E2E8F0";
const muted = "#94A3B8";
const green = "#16A34A";
const greenTint = "#DCFCE7";
const errorTint = "#FEF2F2";
const error = "#EF4444";
const blue = "#2563EB";

function StatusIcon({ stage }: { stage: WithdrawalDetailModel["stage"] }) {
  if (stage === "completed") {
    return (
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: greenTint,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CheckCircle2 size={28} strokeWidth={2.2} color={green} />
      </View>
    );
  }

  if (stage === "failed") {
    return (
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          backgroundColor: errorTint,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <XCircle size={28} strokeWidth={2} color={error} />
      </View>
    );
  }

  return (
    <View
      style={{
        width: 56,
        height: 56,
        borderRadius: 16,
        backgroundColor: "#0F172A",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Landmark size={24} strokeWidth={2} color="#FFFFFF" />
    </View>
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
        style={{ height: "100%", width: `${clamped}%`, borderRadius: 999, backgroundColor: blue }}
      />
    </View>
  );
}

function StepIcon({ state }: { state: WithdrawalStep["state"] }) {
  const size = 22;
  const base = {
    width: size,
    height: size,
    borderRadius: size / 2,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  };

  if (state === "done") {
    return (
      <View style={{ ...base, backgroundColor: greenTint }}>
        <Check size={11} strokeWidth={2.5} color={green} />
      </View>
    );
  }

  if (state === "current") {
    return (
      <View style={{ ...base, backgroundColor: "#EEF6FF" }}>
        <Clock size={11} strokeWidth={2.5} color={blue} />
      </View>
    );
  }

  return (
    <View style={{ ...base, backgroundColor: "#F8FAFC", borderWidth: 1, borderColor: border }} />
  );
}

function StepRow({ step }: { step: WithdrawalStep }) {
  return (
    <Inline align="center" gap="md" style={{ paddingVertical: 6 }}>
      <StepIcon state={step.state} />
      <Text
        variant="label"
        style={{
          fontSize: 12.5,
          color: step.state === "pending" ? secondary : ink,
          fontWeight: step.state === "current" ? "800" : "600",
        }}
      >
        {step.title}
      </Text>
    </Inline>
  );
}

function StepChecklist({ steps }: { steps: WithdrawalStep[] }) {
  if (steps.length === 0) return null;

  return (
    <Surface
      variant="elevated"
      padding="lg"
      radius="lg"
      border="none"
      style={{ borderRadius: 14, ...visualTokens.cards.subtleShadow }}
    >
      <Stack gap="none">
        {steps.map((step) => (
          <StepRow key={step.key} step={step} />
        ))}
      </Stack>
    </Surface>
  );
}

function DetailRows({ rows }: { rows: WithdrawalDetailRow[] }) {
  return (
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
              paddingVertical: 10,
              borderBottomWidth: index === rows.length - 1 ? 0 : 1,
              borderBottomColor: divider,
            }}
          >
            <Text variant="label" style={{ color: secondary, fontSize: 12.5, fontWeight: "500" }}>
              {row.label}
            </Text>
            <Text
              variant="label"
              align="right"
              style={{ color: ink, fontSize: 13, fontWeight: "700" }}
            >
              {row.value}
            </Text>
          </Inline>
        ))}
      </Stack>
    </Surface>
  );
}

export function WithdrawalDetailScenario({
  model,
  onGoToWallet,
  onTryAgain,
}: WithdrawalDetailScenarioProps) {
  if (model.loading || model.stage === null) {
    return (
      <Stack gap="lg" style={{ flex: 1 }}>
        <Text variant="headingMedium">{model.title}</Text>
        <Inline align="center" justify="center" gap="sm">
          <ActivityIndicator />
          <Text color="secondary">Loading withdrawal…</Text>
        </Inline>
      </Stack>
    );
  }

  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Text variant="headingMedium">{model.title}</Text>

      <Stack align="center" gap="sm">
        <StatusIcon stage={model.stage} />
        <Text variant="headingMedium" style={{ color: ink, fontSize: 24, fontWeight: "800" }}>
          {model.amountLabel}
        </Text>
        <Text variant="label" style={{ color: secondary, fontSize: 13, fontWeight: "700" }}>
          {model.statusLabel}
        </Text>
      </Stack>

      {!model.isTerminal ? (
        <Stack gap="lg">
          <Stack gap="xs">
            <ProgressBar percent={model.percent} />
            <Text variant="label" align="center" style={{ color: muted, fontSize: 11 }}>
              {Math.round(model.percent)}% complete
            </Text>
          </Stack>

          <StepChecklist steps={model.steps} />
        </Stack>
      ) : null}

      {model.stage === "failed" && model.failureReason ? (
        <View
          style={{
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
            Reference: {model.failureReason}
          </Text>
        </View>
      ) : null}

      <DetailRows rows={model.rows} />

      {model.refLabel ? (
        <Text variant="label" align="center" style={{ color: muted, fontSize: 10 }}>
          {model.refLabel}
        </Text>
      ) : null}

      <Stack gap="xs">
        <Button onPress={model.actions.secondaryLabel ? onTryAgain : onGoToWallet} fullWidth>
          {model.actions.primaryLabel}
        </Button>
        {model.actions.secondaryLabel ? (
          <Button variant="secondary" onPress={onGoToWallet} fullWidth>
            {model.actions.secondaryLabel}
          </Button>
        ) : null}
      </Stack>
    </Stack>
  );
}
