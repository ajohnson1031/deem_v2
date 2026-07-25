import { ActivityIndicator, Pressable, View } from "react-native";
import {
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Lock,
  Zap,
} from "lucide-react-native";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";
import {
  BANK_LINK_INSTITUTIONS,
  type BankLinkBanner,
  type BankLinkFeature,
  type BankLinkInstitution,
} from "@/src/screens/bankLink";

import type { BankLinkScenarioProps } from "./BankLinkScenario.types";

const ink = "#0F172A";
const secondary = "#64748B";
const muted = "#94A3B8";
const teal = "#14B8A6";
const tealTint = "#E6FAF8";
const tealStrong = "#079A94";
const blue = "#1683F6";
const success = "#22C55E";

const INSTITUTION_COLORS: Record<string, string> = {
  chase: blue,
  wells: "#EF1717",
  boa: "#E52B36",
  capitalOne: "#2B2B7A",
};

const FEATURE_ICONS: Record<string, typeof Lock> = {
  Secure: Lock,
  Private: EyeOff,
  Fast: Zap,
};

function institutionKeyFromProvider(provider: string) {
  return BANK_LINK_INSTITUTIONS.find((institution) => institution.name === provider)?.key ?? "";
}

function bannerBadgeTone(tone: BankLinkBanner["tone"]) {
  if (tone === "success") return "success";
  if (tone === "warning") return "warning";
  if (tone === "error") return "error";

  return "info";
}

function Banner({ banner }: { banner: BankLinkBanner }) {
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

function ScreenHeader({
  title,
  onBack,
  disabled,
}: {
  title: string;
  onBack: () => void;
  disabled?: boolean;
}) {
  return (
    <Inline align="center" gap="sm">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        disabled={disabled}
        onPress={onBack}
        hitSlop={12}
        style={{ opacity: disabled ? 0.4 : 1 }}
      >
        <ChevronLeft size={22} strokeWidth={2.1} color={ink} />
      </Pressable>
      <Text variant="headingMedium">{title}</Text>
    </Inline>
  );
}

function FeatureRow({ feature }: { feature: BankLinkFeature }) {
  const Icon = FEATURE_ICONS[feature.title] ?? Lock;

  return (
    <Inline align="flex-start" gap="md">
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: tealTint,
        }}
      >
        <Icon size={18} strokeWidth={2.1} color={tealStrong} />
      </View>

      <Stack gap="xs" style={{ flex: 1 }}>
        <Text variant="label">{feature.title}</Text>
        <Text variant="bodySmall" color="secondary">
          {feature.description}
        </Text>
      </Stack>
    </Inline>
  );
}

function ConsentStep({
  model,
  onContinue,
  onCancel,
}: Pick<BankLinkScenarioProps, "model" | "onContinue" | "onCancel">) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <ScreenHeader title={model.title} onBack={onCancel} />

      <Text color="secondary">{model.subtitle}</Text>

      {model.banners.map((banner) => (
        <Banner key={`${banner.title}-${banner.message}`} banner={banner} />
      ))}

      <Stack gap="sm">
        {model.features.map((feature) => (
          <FeatureRow key={feature.title} feature={feature} />
        ))}
      </Stack>

      <Button
        onPress={onContinue}
        disabled={!model.actions.canContinue}
        loading={model.state.loadingStart}
        fullWidth
      >
        {model.continueLabel}
      </Button>

      <Text variant="bodySmall" color="secondary" align="center">
        Powered by Plaid
      </Text>
    </Stack>
  );
}

function InstitutionIcon({ institutionKey }: { institutionKey: string }) {
  return (
    <View
      style={{
        width: 38,
        height: 38,
        borderRadius: 19,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: INSTITUTION_COLORS[institutionKey] ?? teal,
      }}
    >
      <Building2 size={18} strokeWidth={2.1} color="#FFFFFF" />
    </View>
  );
}

function InstitutionRow({
  institution,
  disabled,
  onPress,
}: {
  institution: BankLinkInstitution;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={institution.name}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: disabled ? 0.5 : pressed ? 0.7 : 1 })}
    >
      <Inline
        align="center"
        justify="space-between"
        gap="md"
        style={{
          minHeight: 60,
          paddingHorizontal: 4,
          borderBottomWidth: 1,
          borderBottomColor: "rgba(226,232,240,0.9)",
        }}
      >
        <Inline align="center" gap="md">
          <InstitutionIcon institutionKey={institution.key} />
          <Text variant="label">{institution.name}</Text>
        </Inline>
        <ChevronRight size={18} strokeWidth={2.1} color={muted} />
      </Inline>
    </Pressable>
  );
}

function SelectStep({
  model,
  onSelectInstitution,
  onCancel,
}: Pick<BankLinkScenarioProps, "model" | "onSelectInstitution" | "onCancel">) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <ScreenHeader
        title={model.select.title}
        onBack={onCancel}
        disabled={!model.actions.canSelect}
      />

      <Text color="secondary">{model.select.description}</Text>

      {model.state.loadingComplete ? (
        <Inline align="center" justify="center" gap="sm" style={{ minHeight: 60 }}>
          <ActivityIndicator />
          <Text variant="label">{model.select.loadingLabel}</Text>
        </Inline>
      ) : (
        <Stack gap="none">
          {model.select.institutions.map((institution) => (
            <InstitutionRow
              key={institution.key}
              institution={institution}
              disabled={!model.actions.canSelect}
              onPress={() => onSelectInstitution(institution.key)}
            />
          ))}
        </Stack>
      )}

      <Text variant="bodySmall" color="secondary" align="center">
        Powered by Plaid
      </Text>
    </Stack>
  );
}

function SuccessStep({
  model,
  onGoToWallet,
}: Pick<BankLinkScenarioProps, "model" | "onGoToWallet">) {
  const account = model.linkedAccount;

  return (
    <Stack gap="lg" align="center" style={{ flex: 1 }}>
      <Stack gap="md" align="center" style={{ paddingTop: 24 }}>
        <CheckCircle2 size={48} strokeWidth={2} color={success} />
        <Text variant="headingMedium" align="center">
          {model.success.title}
        </Text>
        <Text color="secondary" align="center">
          {model.success.subtitle}
        </Text>
      </Stack>

      {account ? (
        <Surface
          variant="elevated"
          padding="lg"
          radius="xl"
          border="default"
          style={{ width: "100%" }}
        >
          <Inline align="center" justify="space-between" gap="md">
            <Inline align="center" gap="md">
              <InstitutionIcon institutionKey={institutionKeyFromProvider(account.provider)} />
              <Stack gap="none">
                <Text variant="label">{account.provider}</Text>
                {account.masked ? (
                  <Text variant="bodySmall" color="secondary">
                    {account.masked}
                  </Text>
                ) : null}
              </Stack>
            </Inline>
            {account.isPrimary ? <Badge tone="success">Primary</Badge> : null}
          </Inline>
        </Surface>
      ) : null}

      <Button onPress={onGoToWallet} fullWidth>
        {model.success.ctaLabel}
      </Button>
    </Stack>
  );
}

export function BankLinkScenario({
  model,
  onContinue,
  onSelectInstitution,
  onGoToWallet,
  onCancel,
}: BankLinkScenarioProps) {
  if (model.step === "select") {
    return (
      <SelectStep model={model} onSelectInstitution={onSelectInstitution} onCancel={onCancel} />
    );
  }

  if (model.step === "success") {
    return <SuccessStep model={model} onGoToWallet={onGoToWallet} />;
  }

  return <ConsentStep model={model} onContinue={onContinue} onCancel={onCancel} />;
}
