import { ActivityIndicator, Pressable, View } from "react-native";
import { Building2, CheckCircle2, ChevronRight } from "lucide-react-native";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";
import {
  BANK_LINK_INSTITUTIONS,
  type BankLinkBanner,
  type BankLinkInstitution,
  type BankLinkStep,
} from "@/src/screens/bankLink";

import type { BankLinkScenarioProps } from "./BankLinkScenario.types";

const teal = "#14B8A6";
const blue = "#1683F6";
const success = "#22C55E";

const INSTITUTION_COLORS: Record<string, string> = {
  chase: blue,
  wells: "#EF1717",
  boa: "#E52B36",
  capitalOne: "#2B2B7A",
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

function AssuranceRow({ row }: { row: BankLinkStep }) {
  return (
    <Inline align="flex-start" gap="md">
      <Surface variant="elevated" padding="sm" radius="lg" border="default">
        <Text variant="label">✓</Text>
      </Surface>

      <Stack gap="xs" style={{ flex: 1 }}>
        <Text variant="label">{row.title}</Text>
        <Text variant="bodySmall" color="secondary">
          {row.description}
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
      <Stack gap="xs">
        <Text variant="headingMedium">{model.title}</Text>
        <Text color="secondary">{model.subtitle}</Text>
      </Stack>

      {model.banners.map((banner) => (
        <Banner key={`${banner.title}-${banner.message}`} banner={banner} />
      ))}

      <Surface
        variant="elevated"
        padding="xl"
        radius="xl"
        border="default"
        gap="md"
        style={{
          backgroundColor: "#0B1331",
          borderColor: "rgba(224, 242, 254, 0.16)",
        }}
      >
        <Text variant="bodySmall" align="center" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
          {model.hero.title}
        </Text>

        <Text variant="headingMedium" align="center" style={{ color: "#FFFFFF" }}>
          {model.hero.value}
        </Text>

        <Text variant="bodySmall" align="center" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
          {model.hero.helper}
        </Text>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="lg">
        <Stack gap="xs">
          <Text variant="title">{model.provider.title}</Text>
          <Text variant="bodySmall" color="secondary">
            {model.provider.description}
          </Text>
        </Stack>

        {model.state.loadingStart ? (
          <Inline align="center" justify="center" gap="sm">
            <ActivityIndicator />
            <Text variant="label">{model.provider.loadingLabel}</Text>
          </Inline>
        ) : (
          <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="xs">
            <Text variant="label">Secure provider ready</Text>
            <Text variant="bodySmall" color="secondary">
              {model.state.hasLinkToken
                ? "Tap Link Bank to continue."
                : "Preparing secure bank connection…"}
            </Text>
          </Surface>
        )}

        <Button onPress={onContinue} disabled={!model.actions.canContinue}>
          {model.provider.buttonLabel}
        </Button>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">{model.assurances.title}</Text>

        <Stack gap="md">
          {model.assurances.rows.map((row) => (
            <AssuranceRow key={row.title} row={row} />
          ))}
        </Stack>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
        <Text variant="title">{model.next.title}</Text>
        <Text variant="bodySmall" color="secondary">
          {model.next.description}
        </Text>
      </Surface>

      <Button variant="secondary" onPress={onCancel} disabled={!model.actions.canCancel}>
        {model.provider.cancelLabel}
      </Button>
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
        style={{ minHeight: 60, paddingHorizontal: 4 }}
      >
        <Inline align="center" gap="md">
          <InstitutionIcon institutionKey={institution.key} />
          <Text variant="label">{institution.name}</Text>
        </Inline>
        <ChevronRight size={18} strokeWidth={2.1} color="#94A3B8" />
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
      <Stack gap="xs">
        <Text variant="headingMedium">{model.select.title}</Text>
        <Text color="secondary">{model.select.description}</Text>
      </Stack>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="none">
        {model.state.loadingComplete ? (
          <Inline align="center" justify="center" gap="sm" style={{ minHeight: 60 }}>
            <ActivityIndicator />
            <Text variant="label">{model.select.loadingLabel}</Text>
          </Inline>
        ) : (
          <Stack gap="sm">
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
      </Surface>

      <Text variant="bodySmall" color="secondary" align="center">
        Powered by Plaid
      </Text>

      <Button variant="secondary" onPress={onCancel} disabled={!model.actions.canCancel}>
        {model.provider.cancelLabel}
      </Button>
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
