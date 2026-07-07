import { ActivityIndicator } from "react-native";

import { ConversionStateCard } from "@/src/features/conversions";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";
import type { ReceiptRow } from "@/src/screens/receipt";

import type { ReceiptScenarioProps } from "./ReceiptScenario.types";

function ReceiptRowItem({ row }: { row: ReceiptRow }) {
  return (
    <Inline align="center" justify="space-between" gap="md">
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

function ReceiptSection({
  title,
  description,
  rows,
}: {
  title: string;
  description?: string;
  rows: ReceiptRow[];
}) {
  return (
    <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
      <Stack gap="xs">
        <Text variant="title">{title}</Text>
        {description ? (
          <Text variant="bodySmall" color="secondary">
            {description}
          </Text>
        ) : null}
      </Stack>

      <Stack gap="md">
        {rows.map((row) => (
          <ReceiptRowItem key={row.label} row={row} />
        ))}
      </Stack>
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
      <Text variant="headingMedium">{model.title}</Text>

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
            {model.hero.loading ? <ActivityIndicator /> : null}

            <Inline align="center" justify="center" gap="sm">
              <Text
                variant="bodySmall"
                align="center"
                style={{ color: "rgba(224, 242, 254, 0.72)" }}
              >
                {model.hero.title}
              </Text>
              <Badge tone="success">{model.hero.statusLabel}</Badge>
            </Inline>

            <Text variant="headingMedium" align="center" style={{ color: "#FFFFFF" }}>
              {model.hero.value}
            </Text>

            <Text variant="bodySmall" align="center" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
              {model.hero.subtitle}
            </Text>

            <Text variant="title" align="center" style={{ color: "#14B8A6" }}>
              {model.hero.amountLabel}
            </Text>
          </Surface>

          <ReceiptSection
            title={model.sections.detailsTitle}
            description={model.sections.detailsDescription}
            rows={model.detailsRows}
          />

          <Stack gap="xs">
            <Button onPress={onShareReceipt}>{model.actions.shareLabel}</Button>
            <Text variant="bodySmall" color="secondary" align="center">
              {model.actions.shareHint}
            </Text>
          </Stack>

          <Inline gap="md" wrap>
            <Button variant="secondary" onPress={onHome} style={{ flexGrow: 1 }}>
              {model.actions.doneLabel}
            </Button>

            <Button variant="secondary" onPress={onBackToStatus} style={{ flexGrow: 1 }}>
              {model.actions.statusLabel}
            </Button>
          </Inline>

          <Button variant="secondary" onPress={onStartAnother}>
            {model.actions.startAnotherLabel}
          </Button>
        </>
      ) : null}
    </Stack>
  );
}
