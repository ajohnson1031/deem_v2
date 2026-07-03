import { ActivityIndicator } from "react-native";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";
import type { BankLinkBanner } from "@/src/screens/bankLink";

import type { BankLinkScenarioProps } from "./BankLinkScenario.types";

function bannerBadgeTone(tone: BankLinkBanner["tone"]) {
  if (tone === "success") return "success";
  if (tone === "warning") return "warning";
  if (tone === "error") return "error";

  return "info";
}

function Banner({ banner }: { banner: BankLinkBanner }) {
  return (
    <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
      <Inline align="center" justify="space-between" gap="md">
        <Text variant="title" style={{ flex: 1 }}>
          {banner.title}
        </Text>

        <Badge tone={bannerBadgeTone(banner.tone)}>{banner.tone}</Badge>
      </Inline>

      <Text color="secondary">{banner.message}</Text>
    </Surface>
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

      <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="md">
        {model.state.loadingStart ? (
          <Inline align="center" justify="center" gap="sm">
            <ActivityIndicator />
            <Text variant="label">{model.loadingLabel}</Text>
          </Inline>
        ) : (
          <Stack gap="md">
            <Stack gap="xs">
              <Text variant="title">{model.linkTokenLabel}</Text>
              <Text color="secondary">{model.linkTokenValue}</Text>
            </Stack>

            <Button onPress={onComplete} disabled={!model.actions.canComplete}>
              {model.buttonLabel}
            </Button>
          </Stack>
        )}
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
        <Text variant="title">{model.whatHappensNextTitle}</Text>
        <Text color="secondary">{model.whatHappensNext}</Text>
      </Surface>

      <Button variant="secondary" onPress={onCancel} disabled={!model.actions.canCancel}>
        {model.cancelLabel}
      </Button>
    </Stack>
  );
}
