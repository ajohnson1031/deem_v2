import { ActivityIndicator } from "react-native";

import { ConversionStateCard } from "@/src/features/conversions";

import { Button, Inline, Stack, Surface, Text } from "@/src/design";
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

function ReceiptSection({ title, rows }: { title: string; rows: ReceiptRow[] }) {
  return (
    <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
      <Text variant="title">{title}</Text>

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

            <Text variant="bodySmall" align="center" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
              {model.hero.title}
            </Text>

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

          <ReceiptSection title={model.sections.breakdownTitle} rows={model.breakdownRows} />

          <ReceiptSection title={model.sections.detailsTitle} rows={model.detailsRows} />

          <ReceiptSection title={model.sections.destinationTitle} rows={model.destinationRows} />

          <Inline gap="md" wrap>
            <Button onPress={onShareReceipt} style={{ flexGrow: 1 }}>
              {model.actions.shareLabel}
            </Button>

            <Button variant="secondary" onPress={onHome} style={{ flexGrow: 1 }}>
              {model.actions.doneLabel}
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
        </>
      ) : null}
    </Stack>
  );
}
