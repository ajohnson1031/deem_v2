import { ActivityIndicator } from "react-native";

import { ConversionStateCard } from "@/src/features/conversions";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";
import type { ReceiptBanner, ReceiptRow } from "@/src/screens/receipt";

import type { ReceiptScenarioProps } from "./ReceiptScenario.types";

function bannerBadgeTone(tone: ReceiptBanner["tone"]) {
  if (tone === "success") return "success";
  if (tone === "warning") return "warning";
  if (tone === "error") return "error";

  return "info";
}

function Banner({ banner }: { banner: ReceiptBanner }) {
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

function ReceiptRowItem({ row }: { row: ReceiptRow }) {
  return (
    <Inline align="flex-start" justify="space-between" gap="md">
      <Stack gap="xs" style={{ flex: 1 }}>
        <Text variant="label">{row.label}</Text>
        {row.helper ? (
          <Text variant="bodySmall" color="secondary">
            {row.helper}
          </Text>
        ) : null}
      </Stack>

      <Text variant="label" align="right" style={{ flex: 1 }}>
        {row.value}
      </Text>
    </Inline>
  );
}

export function ReceiptScenario({
  model,
  onRefresh,
  onHome,
  onBackToStatus,
  onStartAnother,
  onShareReceipt,
}: ReceiptScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="xs">
        <Text variant="headingMedium">{model.title}</Text>
        <Text color="secondary">{model.subtitle}</Text>
      </Stack>

      {model.banners.map((banner) => (
        <Banner key={`${banner.title}-${banner.message}`} banner={banner} />
      ))}

      {model.stateCard ? (
        <ConversionStateCard
          title={model.stateCard.title}
          message={model.stateCard.message}
          tone={model.stateCard.tone}
          primaryLabel={model.stateCard.primaryLabel}
          onPrimary={model.stateCard.primaryLabel === "Try again" ? onRefresh : onHome}
          secondaryLabel={model.stateCard.secondaryLabel}
          onSecondary={model.stateCard.secondaryLabel ? onHome : undefined}
        />
      ) : model.hero ? (
        <>
          <Surface variant="elevated" padding="xl" radius="xl" border="default" gap="md">
            {model.hero.loading ? <ActivityIndicator /> : null}

            <Text color="secondary" align="center">
              {model.hero.title}
            </Text>

            <Text variant="headingMedium" align="center">
              {model.hero.value}
            </Text>

            <Text variant="bodySmall" color="secondary" align="center">
              {model.hero.subtitle}
            </Text>
          </Surface>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">Conversion details</Text>

            <Stack gap="md">
              {model.rows.map((row) => (
                <ReceiptRowItem key={row.label} row={row} />
              ))}
            </Stack>
          </Surface>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">Receipt</Text>

            <Stack gap="md">
              {model.metadataRows.map((row) => (
                <ReceiptRowItem key={row.label} row={row} />
              ))}
            </Stack>
          </Surface>

          {model.timelineRows.length ? (
            <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
              <Text variant="title">Timeline summary</Text>

              <Stack gap="md">
                {model.timelineRows.map((row) => (
                  <ReceiptRowItem key={`${row.label}-${row.value}`} row={row} />
                ))}
              </Stack>
            </Surface>
          ) : null}

          <Inline gap="md" wrap>
            <Button onPress={onShareReceipt} style={{ flexGrow: 1 }}>
              {model.actions.shareLabel}
            </Button>

            <Button variant="secondary" onPress={onRefresh} style={{ flexGrow: 1 }}>
              {model.actions.downloadLabel}
            </Button>
          </Inline>

          <Inline gap="md" wrap>
            <Button variant="secondary" onPress={onBackToStatus} style={{ flexGrow: 1 }}>
              {model.actions.statusLabel}
            </Button>

            <Button variant="secondary" onPress={onStartAnother} style={{ flexGrow: 1 }}>
              {model.actions.startAnotherLabel}
            </Button>
          </Inline>

          <Button variant="secondary" onPress={onHome}>
            {model.actions.homeLabel}
          </Button>
        </>
      ) : null}
    </Stack>
  );
}
