import { ConversionStateCard, ReceiptSummaryCard } from "@/src/features/conversions";

import { Badge, Inline, Stack, Surface, Text } from "@/src/design";
import type { ReceiptBanner } from "@/src/screens/receipt";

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
      ) : model.summary ? (
        <ReceiptSummaryCard
          loading={model.summary.loading}
          conversion={model.summary.conversion}
          bankLabel={model.summary.bankLabel}
          error={model.summary.error}
          receiptCopied={model.summary.receiptCopied}
          onHome={onHome}
          onBackToStatus={onBackToStatus}
          onStartAnother={onStartAnother}
          onShareReceipt={onShareReceipt}
        />
      ) : null}
    </Stack>
  );
}
