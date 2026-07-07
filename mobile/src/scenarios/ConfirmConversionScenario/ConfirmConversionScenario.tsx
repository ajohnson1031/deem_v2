import { ActivityIndicator } from "react-native";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";

import type { ConfirmConversionScenarioProps } from "./ConfirmConversionScenario.types";

export function ConfirmConversionScenario({
  model,
  onConfirm,
  onBack,
}: ConfirmConversionScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Inline align="center" justify="space-between" gap="md">
        <Button variant="secondary" onPress={onBack} disabled={model.state.loading}>
          ‹ Back
        </Button>

        <Text variant="headingMedium">{model.title}</Text>

        <Text variant="label" color="secondary">
          3/3
        </Text>
      </Inline>

      <Text color="secondary">{model.subtitle}</Text>

      <Surface
        variant="elevated"
        padding="xl"
        radius="xl"
        border="default"
        gap="lg"
        style={{
          backgroundColor: "#0B1331",
          borderColor: "rgba(224, 242, 254, 0.16)",
        }}
      >
        <Stack gap="xs">
          <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
            {model.hero.fromLabel}
          </Text>
          <Text variant="title" style={{ color: "#FFFFFF" }}>
            {model.hero.fromValue}
          </Text>
        </Stack>

        <Text variant="headingMedium" align="center" style={{ color: "#14B8A6" }}>
          ↓
        </Text>

        <Stack gap="xs">
          <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
            {model.hero.toLabel}
          </Text>
          <Text variant="headingMedium" style={{ color: "#FFFFFF" }}>
            {model.hero.toValue}
          </Text>
        </Stack>

        <Surface
          variant="secondary"
          padding="md"
          radius="xl"
          border="default"
          style={{
            backgroundColor: "rgba(224, 242, 254, 0.10)",
            borderColor: "rgba(224, 242, 254, 0.12)",
          }}
        >
          <Inline align="center" justify="space-between" gap="md">
            <Text variant="label" style={{ color: "#FFFFFF" }}>
              {model.hero.etaLabel}
            </Text>
            <Badge tone="neutral">Estimated</Badge>
          </Inline>
        </Surface>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Details</Text>

        <Stack gap="md">
          {model.rows.map((row) => (
            <Inline key={row.label} align="center" justify="space-between" gap="md">
              <Text color="secondary" style={{ flex: 1 }}>
                {row.label}
              </Text>

              <Text variant="label" align="right" style={{ flex: 1 }}>
                {row.value}
              </Text>
            </Inline>
          ))}
        </Stack>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="xs">
        <Inline align="center" justify="space-between" gap="md">
          <Text variant="title">{model.hero.warningTitle}</Text>
          <Badge tone="warning">Review</Badge>
        </Inline>

        <Text variant="bodySmall" color="secondary">
          {model.hero.warningDescription}
        </Text>
      </Surface>

      {model.state.error ? (
        <Surface variant="secondary" padding="md" radius="xl" border="default">
          <Text variant="bodySmall" color="error">
            {model.state.error}
          </Text>
        </Surface>
      ) : null}

      <Button onPress={onConfirm} disabled={!model.actions.canConfirm}>
        {model.actions.confirmLabel}
      </Button>

      {model.state.loading ? (
        <Inline align="center" justify="center" gap="sm">
          <ActivityIndicator />
          <Text variant="label">Starting Conversion…</Text>
        </Inline>
      ) : null}
    </Stack>
  );
}
