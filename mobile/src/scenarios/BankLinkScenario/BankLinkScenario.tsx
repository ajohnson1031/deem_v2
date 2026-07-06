import { ActivityIndicator } from "react-native";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";
import type { BankLinkBanner, BankLinkStep } from "@/src/screens/bankLink";

import type { BankLinkScenarioProps } from "./BankLinkScenario.types";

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

export function BankLinkScenario({ model, onComplete, onCancel }: BankLinkScenarioProps) {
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

        <Button onPress={onComplete} disabled={!model.actions.canComplete}>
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
