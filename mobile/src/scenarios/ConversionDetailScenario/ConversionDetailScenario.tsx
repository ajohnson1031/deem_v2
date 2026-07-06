import {
  ConversionHeroCard,
  ConversionStateCard,
  GroupedTimelineList,
  StepRow,
} from "@/src/features/conversions";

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

function DetailRow({ row }: { row: ConversionDetailSummaryRow }) {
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
        <ConversionHeroCard
          loading={model.hero.loading}
          conversion={model.hero.conversion}
          headline={model.hero.headline}
          percent={model.hero.percent}
          tone={model.hero.tone}
          eta={model.hero.eta}
          requiresAction={model.hero.requiresAction}
          error={model.hero.error}
          onRefresh={onRefresh}
          onGoHome={onGoHome}
          onStartAnother={onStartAnother}
          onLinkBank={onLinkBank}
          onViewReceipt={onViewReceipt}
        />
      ) : null}

      {model.flags.hasRenderableConversion ? (
        <>
          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">{model.sections.summaryTitle}</Text>

            <Stack gap="md">
              {model.summaryRows.map((row) => (
                <DetailRow key={row.label} row={row} />
              ))}
            </Stack>
          </Surface>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">{model.sections.payoutTitle}</Text>

            <Stack gap="md">
              {model.payoutRows.map((row) => (
                <DetailRow key={row.label} row={row} />
              ))}
            </Stack>
          </Surface>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Stack gap="xs">
              <Text variant="title">{model.sections.stepsTitle}</Text>
              <Text color="secondary">{model.sections.stepsDescription}</Text>
            </Stack>

            <Stack gap="sm">
              {model.steps.map((step) => (
                <StepRow key={step.key} step={step} />
              ))}
            </Stack>
          </Surface>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Stack gap="xs">
              <Text variant="title">{model.sections.updatesTitle}</Text>
              <Text color="secondary">{model.sections.updatesDescription}</Text>
            </Stack>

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
