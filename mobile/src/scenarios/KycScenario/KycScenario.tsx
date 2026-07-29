import { Pressable, TextInput, View } from "react-native";
import {
  CheckCircle2,
  ChevronLeft,
  Clock,
  IdCard,
  ShieldCheck,
  XCircle,
} from "lucide-react-native";

import { Button, Inline, Stack, Surface, Text, useTheme } from "@/src/design";
import type { KycField, KycReviewRow } from "@/src/screens/kyc";

import type { KycScenarioProps } from "./KycScenario.types";

const ink = "#0F172A";
const muted = "#94A3B8";
const border = "#E3E6EB";
const surfaceTint = "#F8FAFC";
const teal = "#14B8A6";
const tealTint = "#E6FAF8";
const blue = "#1683F6";
const blueTint = "#EEF6FF";
const amber = "#B45309";
const amberTint = "#FFF7ED";
const success = "#22C55E";
const error = "#EF4444";
const errorTint = "#FEF2F2";

function ScreenHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <Inline align="center" gap="sm">
      <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onBack} hitSlop={12}>
        <ChevronLeft size={22} strokeWidth={2.1} color={ink} />
      </Pressable>
      <Text variant="headingMedium">{title}</Text>
    </Inline>
  );
}

function HeroIcon({
  Icon,
  tone,
}: {
  Icon: typeof ShieldCheck;
  tone: "info" | "warning" | "success" | "error";
}) {
  const bg =
    tone === "success"
      ? "#DCFCE7"
      : tone === "warning"
        ? amberTint
        : tone === "error"
          ? errorTint
          : blueTint;
  const color =
    tone === "success" ? "#16A34A" : tone === "warning" ? amber : tone === "error" ? error : blue;

  return (
    <View
      style={{
        width: 56,
        height: 56,
        borderRadius: 16,
        backgroundColor: bg,
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
        marginTop: 12,
        marginBottom: 4,
      }}
    >
      <Icon size={26} strokeWidth={2} color={color} />
    </View>
  );
}

function FormInput({
  field,
  editable,
  onChangeText,
}: {
  field: KycField;
  editable: boolean;
  onChangeText: (value: string) => void;
}) {
  const theme = useTheme();

  return (
    <Stack gap="sm">
      <Text variant="label">{field.label}</Text>

      <TextInput
        value={field.value}
        onChangeText={onChangeText}
        placeholder={field.placeholder}
        placeholderTextColor={muted}
        editable={editable}
        keyboardType={field.keyboardType}
        maxLength={field.maxLength}
        autoCapitalize={field.key === "legalName" || field.key === "addressLine" ? "words" : "none"}
        style={{
          minHeight: 48,
          borderWidth: 1,
          borderColor: border,
          borderRadius: 10,
          paddingHorizontal: theme.spacing.md,
          color: ink,
          backgroundColor: "#FFFFFF",
          fontSize: 15,
        }}
      />
    </Stack>
  );
}

function IdCaptureBox({
  label,
  captured,
  onPress,
}: {
  label: string;
  captured: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={{ flex: 1 }}
    >
      <Surface
        variant="secondary"
        padding="lg"
        radius="lg"
        style={{
          borderWidth: 2,
          borderStyle: captured ? "solid" : "dashed",
          borderColor: captured ? teal : border,
          backgroundColor: captured ? tealTint : surfaceTint,
          alignItems: "center",
          gap: 6,
        }}
      >
        <IdCard size={22} strokeWidth={2} color={captured ? teal : muted} />
        <Text variant="bodySmall" align="center" style={{ fontWeight: "700", color: ink }}>
          {label}
        </Text>
      </Surface>
    </Pressable>
  );
}

function ReviewRow({ row }: { row: KycReviewRow }) {
  return (
    <Inline
      align="center"
      justify="space-between"
      gap="md"
      style={{ paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: "#E2E8F0" }}
    >
      <Text variant="bodySmall" color="secondary">
        {row.label}
      </Text>
      <Text variant="label">{row.value}</Text>
    </Inline>
  );
}

function IntroStep({
  model,
  onGetStarted,
  onCancel,
}: Pick<KycScenarioProps, "model" | "onGetStarted" | "onCancel">) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <ScreenHeader title={model.title} onBack={onCancel} />

      <HeroIcon Icon={ShieldCheck} tone="info" />

      <Text variant="headingMedium" align="center">
        {model.intro.title}
      </Text>
      <Text color="secondary" align="center">
        {model.intro.body}
      </Text>

      <Button onPress={onGetStarted} fullWidth>
        Get Started
      </Button>
      <Button variant="secondary" onPress={onCancel} fullWidth>
        Not Now
      </Button>
    </Stack>
  );
}

function PersonalInfoStep({
  model,
  onChangeField,
  onContinuePersonalInfo,
  onBack,
}: Pick<KycScenarioProps, "model" | "onChangeField" | "onContinuePersonalInfo" | "onBack">) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <ScreenHeader title="Your Info" onBack={onBack} />

      {model.personalInfo.fields.map((field) => (
        <FormInput
          key={field.key}
          field={field}
          editable={!model.loading}
          onChangeText={(value) => onChangeField(field.key, value)}
        />
      ))}

      <Button
        onPress={onContinuePersonalInfo}
        disabled={!model.actions.canContinuePersonalInfo}
        fullWidth
      >
        Continue
      </Button>
    </Stack>
  );
}

function IdPhotoStep({
  model,
  onCaptureIdFront,
  onCaptureIdBack,
  onContinueIdPhoto,
  onBack,
}: Pick<
  KycScenarioProps,
  "model" | "onCaptureIdFront" | "onCaptureIdBack" | "onContinueIdPhoto" | "onBack"
>) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <ScreenHeader title="Upload ID" onBack={onBack} />

      <Text color="secondary">{model.idPhoto.body}</Text>

      <Inline gap="sm" align="stretch">
        <IdCaptureBox
          label={model.idPhoto.frontLabel}
          captured={model.idPhoto.frontCaptured}
          onPress={onCaptureIdFront}
        />
        <IdCaptureBox
          label={model.idPhoto.backLabel}
          captured={model.idPhoto.backCaptured}
          onPress={onCaptureIdBack}
        />
      </Inline>

      <Button onPress={onContinueIdPhoto} disabled={!model.actions.canContinueIdPhoto} fullWidth>
        Continue
      </Button>
    </Stack>
  );
}

function ReviewStep({
  model,
  onSubmit,
  onBack,
}: Pick<KycScenarioProps, "model" | "onSubmit" | "onBack">) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <ScreenHeader title="Review & Submit" onBack={onBack} />

      <Text variant="label" style={{ textTransform: "uppercase", fontSize: 12.5, color: ink }}>
        Your Information
      </Text>

      <Surface variant="secondary" padding="md" radius="lg" border="default">
        {model.review.rows.map((row) => (
          <ReviewRow key={row.label} row={row} />
        ))}
      </Surface>

      <Button onPress={onSubmit} loading={model.loading} fullWidth>
        Submit for Review
      </Button>
    </Stack>
  );
}

function PendingStep({ model, onCancel }: Pick<KycScenarioProps, "model" | "onCancel">) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <ScreenHeader title={model.title} onBack={onCancel} />

      <HeroIcon Icon={Clock} tone="warning" />

      <Text variant="headingMedium" align="center">
        {model.pending.title}
      </Text>
      <Text color="secondary" align="center">
        {model.pending.body}
      </Text>

      <Button variant="secondary" onPress={onCancel} fullWidth>
        Back to Wallet
      </Button>
    </Stack>
  );
}

function ApprovedStep({
  model,
  onContinueApproved,
}: Pick<KycScenarioProps, "model" | "onContinueApproved">) {
  return (
    <Stack gap="lg" align="center" style={{ flex: 1 }}>
      <Stack gap="md" align="center" style={{ paddingTop: 24 }}>
        <CheckCircle2 size={48} strokeWidth={2} color={success} />
        <Text variant="headingMedium" align="center">
          {model.approved.title}
        </Text>
        <Text color="secondary" align="center">
          {model.approved.body}
        </Text>
      </Stack>

      <Button onPress={onContinueApproved} fullWidth>
        Continue
      </Button>
    </Stack>
  );
}

function RejectedStep({
  model,
  onRetakePhoto,
  onContactSupport,
}: Pick<KycScenarioProps, "model" | "onRetakePhoto" | "onContactSupport">) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <ScreenHeader title={model.title} onBack={onContactSupport} />

      <HeroIcon Icon={XCircle} tone="error" />

      <Text variant="headingMedium" align="center">
        {model.rejected.title}
      </Text>
      <Text color="secondary" align="center">
        {model.rejected.body}
      </Text>

      <Text
        variant="bodySmall"
        align="center"
        style={{
          fontFamily: "Menlo",
          color: muted,
          backgroundColor: surfaceTint,
          borderWidth: 1,
          borderColor: border,
          borderRadius: 8,
          padding: 10,
        }}
      >
        Reference: {model.rejected.referenceCode}
      </Text>

      <Button onPress={onRetakePhoto} fullWidth>
        Retake Photo
      </Button>
      <Button variant="secondary" onPress={onContactSupport} fullWidth>
        Contact Support
      </Button>
    </Stack>
  );
}

export function KycScenario({
  model,
  onGetStarted,
  onChangeField,
  onContinuePersonalInfo,
  onCaptureIdFront,
  onCaptureIdBack,
  onContinueIdPhoto,
  onSubmit,
  onRetakePhoto,
  onContactSupport,
  onContinueApproved,
  onBack,
  onCancel,
}: KycScenarioProps) {
  if (model.step === "personalInfo") {
    return (
      <PersonalInfoStep
        model={model}
        onChangeField={onChangeField}
        onContinuePersonalInfo={onContinuePersonalInfo}
        onBack={onBack}
      />
    );
  }

  if (model.step === "idPhoto") {
    return (
      <IdPhotoStep
        model={model}
        onCaptureIdFront={onCaptureIdFront}
        onCaptureIdBack={onCaptureIdBack}
        onContinueIdPhoto={onContinueIdPhoto}
        onBack={onBack}
      />
    );
  }

  if (model.step === "review") {
    return <ReviewStep model={model} onSubmit={onSubmit} onBack={onBack} />;
  }

  if (model.step === "pending") {
    return <PendingStep model={model} onCancel={onCancel} />;
  }

  if (model.step === "approved") {
    return <ApprovedStep model={model} onContinueApproved={onContinueApproved} />;
  }

  if (model.step === "rejected") {
    return (
      <RejectedStep
        model={model}
        onRetakePhoto={onRetakePhoto}
        onContactSupport={onContactSupport}
      />
    );
  }

  return <IntroStep model={model} onGetStarted={onGetStarted} onCancel={onCancel} />;
}
