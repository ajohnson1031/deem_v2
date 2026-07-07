import { ActivityIndicator, Pressable, TextInput } from "react-native";

import { Badge, Button, Inline, Stack, Surface, Text, useTheme } from "@/src/design";
import type { WithdrawShortcut } from "@/src/screens/withdraw";

import type { WithdrawScenarioProps } from "./WithdrawScenario.types";

function ShortcutChip({
  shortcut,
  disabled,
  onPress,
}: {
  shortcut: WithdrawShortcut;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: shortcut.selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        flexGrow: 1,
        opacity: disabled ? 0.48 : pressed ? 0.72 : 1,
      })}
    >
      <Surface
        variant={shortcut.selected ? "elevated" : "secondary"}
        padding="sm"
        radius="xl"
        border={shortcut.selected ? "strong" : "default"}
      >
        <Text variant="label" align="center">
          {shortcut.label}
        </Text>
      </Surface>
    </Pressable>
  );
}

export function WithdrawScenario({
  model,
  onChangeAmount,
  onSelectShortcut,
  onReview,
  onBack,
}: WithdrawScenarioProps) {
  const theme = useTheme();

  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Inline align="center" justify="space-between" gap="md">
        <Pressable accessibilityRole="button" onPress={onBack}>
          <Text variant="label">‹ Back</Text>
        </Pressable>

        <Text variant="headingMedium">{model.title}</Text>

        <Text variant="label" color="secondary">
          1/2
        </Text>
      </Inline>

      <Text variant="bodySmall" color="secondary">
        {model.subtitle}
      </Text>

      <Surface
        variant="elevated"
        padding="lg"
        radius="xl"
        border="default"
        gap="sm"
        style={{
          backgroundColor: "#0B1331",
          borderColor: "rgba(224, 242, 254, 0.16)",
        }}
      >
        <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
          {model.available.label}
        </Text>

        <Text variant="headingMedium" style={{ color: "#FFFFFF" }}>
          {model.available.xrpValue}
        </Text>

        <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
          {model.available.usdValue}
        </Text>

        <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
          {model.available.helper}
        </Text>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="lg">
        <Stack gap="xs">
          <Text variant="title">{model.amount.label}</Text>
          <Text variant="bodySmall" color="secondary">
            {model.amount.helper}
          </Text>
        </Stack>

        <TextInput
          value={model.amount.value}
          onChangeText={onChangeAmount}
          keyboardType="decimal-pad"
          placeholder={model.amount.placeholder}
          placeholderTextColor={theme.colors.text.tertiary}
          style={{
            minHeight: 56,
            borderWidth: 1,
            borderColor: model.amount.validationMessage
              ? theme.colors.text.error
              : theme.colors.border.default,
            borderRadius: theme.radius.lg,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
            color: theme.colors.text.primary,
            backgroundColor: theme.colors.surface.primary,
            fontSize: 20,
            fontWeight: "800",
          }}
        />

        {model.amount.validationMessage ? (
          <Text variant="bodySmall" color="error">
            {model.amount.validationMessage}
          </Text>
        ) : null}

        <Inline gap="sm" wrap>
          {model.shortcuts.map((shortcut) => (
            <ShortcutChip
              key={shortcut.key}
              shortcut={shortcut}
              disabled={model.state.loading}
              onPress={() => onSelectShortcut(shortcut.key)}
            />
          ))}
        </Inline>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">{model.destination.title}</Text>

        <Inline align="center" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="label">{model.destination.label}</Text>
            <Text variant="bodySmall" color="secondary">
              {model.destination.helper}
            </Text>
          </Stack>

          <Badge tone="neutral">{model.destination.statusLabel}</Badge>
        </Inline>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Stack gap="xs">
          <Text variant="title">{model.estimate.title}</Text>
          <Text variant="bodySmall" color="secondary">
            {model.estimate.helper}
          </Text>
        </Stack>

        <Stack gap="md">
          {model.estimate.rows.map((row) => (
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

      {model.state.error ? (
        <Surface variant="secondary" padding="md" radius="xl" border="default">
          <Text variant="bodySmall" color="error">
            {model.state.error}
          </Text>
        </Surface>
      ) : null}

      <Stack gap="xs">
        <Button onPress={onReview} disabled={!model.actions.canReview}>
          {model.actions.reviewLabel}
        </Button>

        {model.actions.disabledReason ? (
          <Text variant="bodySmall" color="secondary" align="center">
            {model.actions.disabledReason}
          </Text>
        ) : null}
      </Stack>

      {model.state.loading ? (
        <Inline align="center" justify="center" gap="sm">
          <ActivityIndicator />
          <Text variant="label">Preparing withdrawal…</Text>
        </Inline>
      ) : null}
    </Stack>
  );
}
