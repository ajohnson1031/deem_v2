import { ActivityIndicator, Pressable } from "react-native";
import { ChevronLeft } from "lucide-react-native";

import { Button, Inline, Stack, Surface, Text, useTheme } from "@/src/design";

import type { ConfirmConversionRow } from "@/src/screens/confirmConversion";
import type { ConfirmConversionScenarioProps } from "./ConfirmConversionScenario.types";

function ScreenHeader({
  title,
  onBack,
  disabled,
}: {
  title: string;
  onBack: () => void;
  disabled?: boolean;
}) {
  const theme = useTheme();

  return (
    <Inline align="center" gap="sm">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        disabled={disabled}
        onPress={onBack}
        hitSlop={12}
        style={{ opacity: disabled ? 0.4 : 1 }}
      >
        <ChevronLeft size={22} strokeWidth={2.1} color={theme.colors.text.primary} />
      </Pressable>
      <Text variant="headingMedium">{title}</Text>
    </Inline>
  );
}

function SummaryRow({ row }: { row: ConfirmConversionRow }) {
  return (
    <Inline
      align="center"
      justify="space-between"
      gap="md"
      style={{ paddingVertical: row.emphasis ? 4 : 0 }}
    >
      <Text color="secondary" style={row.emphasis ? { flex: 1, fontWeight: "800" } : { flex: 1 }}>
        {row.label}
      </Text>

      <Text variant={row.emphasis ? "title" : "label"} align="right" style={{ flex: 1 }}>
        {row.value}
      </Text>
    </Inline>
  );
}

export function ConfirmConversionScenario({
  model,
  onConfirm,
  onBack,
}: ConfirmConversionScenarioProps) {
  const theme = useTheme();

  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <ScreenHeader title={model.title} onBack={onBack} disabled={model.state.loading} />

      <Stack gap="sm">
        <Text
          variant="label"
          style={{ textTransform: "uppercase", fontSize: 12.5, color: theme.colors.text.primary }}
        >
          Summary
        </Text>

        <Surface variant="secondary" padding="lg" radius="xl" border="default">
          <Stack gap="md">
            {model.rows.map((row) => (
              <SummaryRow key={row.label} row={row} />
            ))}
          </Stack>
        </Surface>
      </Stack>

      {model.state.error ? (
        <Text
          variant="bodySmall"
          style={{ color: theme.colors.status.error, fontSize: 11.5, fontWeight: "700" }}
        >
          {model.state.error}
        </Text>
      ) : null}

      <Button onPress={onConfirm} disabled={!model.actions.canConfirm} fullWidth>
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
