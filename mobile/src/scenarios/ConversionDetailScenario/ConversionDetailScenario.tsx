import { ActivityIndicator } from "react-native";

import { ConversionStateCard, GroupedTimelineList, StepRow } from "@/src/features/conversions";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";
import type {
  ConversionDetailBanner,
  ConversionDetailSummaryRow,
} from "@/src/screens/conversionDetail";

import type { ConversionDetailScenarioProps } from "./ConversionDetailScenario.types";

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

function DetailRow({ row }: { row: ConversionDetailSummaryRow }) {
  return (
    <Inline align="flex-start" justify="space-between" gap="md">
      <Stack gap="xs" style={{ flex: 1 }}>
        <Text color="secondary">{row.label}</Text>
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

function DetailSection({ title, rows }: { title: string; rows: ConversionDetailSummaryRow[] }) {
  return (
    <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
      <Text variant="title">{title}</Text>

      <Stack gap="md">
        {rows.map((row) => (
          <DetailRow key={row.label} row={row} />
        ))}
      </Stack>
    </Surface>
  );
}

export function ConversionDetailScenario({
  model,
  onRefresh,
  onGoHome,
  onStartAnother,
  onLinkBank,
  onViewReceipt,
}: ConversionDetailScenarioProps) {
  function onPrimaryAction() {
    if (model.actions.canShowReceipt) {
      onViewReceipt();
      return;
    }

    if (model.actions.canLinkBank) {
      onLinkBank();
      return;
    }

    onRefresh();
  }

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
          onPrimary={model.stateCard.primaryLabel === "Try again" ? onRefresh : onGoHome}
          secondaryLabel={model.stateCard.secondaryLabel}
          onSecondary={model.stateCard.secondaryLabel ? onGoHome : undefined}
        />
      ) : model.hero ? (
        <Surface
          variant="elevated"
          padding="lg"
          radius="xl"
          border="default"
          gap="lg"
          style={{
            backgroundColor: "#0B1331",
            borderColor: "rgba(224, 242, 254, 0.16)",
          }}
        >
          {model.hero.loading ? (
            <Inline align="center" justify="center" gap="sm">
              <ActivityIndicator />
              <Text variant="label" style={{ color: "#FFFFFF" }}>
                Loading conversion…
              </Text>
            </Inline>
          ) : (
            <>
              <Inline align="flex-start" justify="space-between" gap="md">
                <Stack gap="xs" style={{ flex: 1 }}>
                  <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
                    Status
                  </Text>
                  <Text variant="headingMedium" style={{ color: "#FFFFFF" }}>
                    {model.hero.headline}
                  </Text>
                </Stack>

                <Badge tone={model.hero.requiresAction ? "warning" : "success"}>
                  {model.hero.percent}%
                </Badge>
              </Inline>

              <Surface
                variant="secondary"
                padding="sm"
                radius="xl"
                border="default"
                style={{
                  backgroundColor: "rgba(224, 242, 254, 0.12)",
                  borderColor: "rgba(224, 242, 254, 0.14)",
                }}
              >
                <Surface
                  variant="elevated"
                  padding="xs"
                  radius="xl"
                  style={{
                    width: `${Math.max(8, Math.min(model.hero.percent, 100))}%`,
                    backgroundColor: "#14B8A6",
                  }}
                />
              </Surface>

              <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
                {model.hero.eta
                  ? `ETA ${model.hero.eta}`
                  : "Updates appear as the conversion progresses."}
              </Text>
            </>
          )}
        </Surface>
      ) : null}

      {model.flags.hasRenderableConversion ? (
        <>
          <DetailSection title={model.sections.summaryTitle} rows={model.summaryRows} />

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">{model.sections.stepsTitle}</Text>

            <Stack gap="sm">
              {model.steps.map((step) => (
                <StepRow key={step.key} step={step} />
              ))}
            </Stack>
          </Surface>

          <DetailSection title={model.sections.payoutTitle} rows={model.payoutRows} />

          <DetailSection title={model.sections.receiptTitle} rows={model.receiptRows} />

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">{model.sections.updatesTitle}</Text>
            <GroupedTimelineList timeline={model.timeline} />
          </Surface>

          <Inline gap="md" wrap>
            <Button onPress={onPrimaryAction} style={{ flexGrow: 1 }}>
              {model.actions.primaryLabel}
            </Button>

            <Button variant="secondary" onPress={onStartAnother} style={{ flexGrow: 1 }}>
              {model.actions.secondaryLabel}
            </Button>
          </Inline>
        </>
      ) : null}
    </Stack>
  );
}
