import { ActivityIndicator, Pressable, TextInput } from "react-native";

import { Button, Inline, Stack, Surface, Text, useTheme } from "@/src/design";

import type { AddCardEntryMode, AddCardField, AddCardType } from "@/src/screens/addCard";
import type { AddCardScenarioProps } from "./AddCardScenario.types";

function SegmentedOption({
  label,
  selected,
  disabled,
  onPress,
}: {
  label: string;
  selected: boolean;
  disabled: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        borderRadius: theme.radius.xl,
        opacity: disabled ? theme.opacity.disabled : pressed ? theme.opacity.pressed : 1,
      })}
    >
      <Surface
        variant={selected ? "elevated" : "secondary"}
        padding="sm"
        radius="xl"
        border={selected ? "strong" : "default"}
      >
        <Text variant="label" align="center">
          {label}
        </Text>
      </Surface>
    </Pressable>
  );
}

function TypeOption({
  label,
  description,
  selected,
  disabled,
  onPress,
}: {
  label: string;
  description: string;
  selected: boolean;
  disabled: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        borderRadius: theme.radius.lg,
        opacity: disabled ? theme.opacity.disabled : pressed ? theme.opacity.pressed : 1,
      })}
    >
      <Surface
        variant={selected ? "elevated" : "secondary"}
        padding="md"
        radius="lg"
        border={selected ? "strong" : "default"}
        gap="xs"
      >
        <Text variant="label">{label}</Text>
        <Text variant="bodySmall" color="secondary">
          {description}
        </Text>
      </Surface>
    </Pressable>
  );
}

function FormInput({
  field,
  editable,
  keyboardType,
  maxLength,
  onChangeText,
}: {
  field: AddCardField;
  editable: boolean;
  keyboardType?: "default" | "number-pad" | "decimal-pad";
  maxLength?: number;
  onChangeText?: (value: string) => void;
}) {
  const theme = useTheme();

  return (
    <Stack gap="sm">
      <Text variant="label">{field.label}</Text>

      <TextInput
        value={field.value}
        onChangeText={onChangeText}
        placeholder={field.placeholder}
        placeholderTextColor={theme.colors.text.tertiary}
        editable={editable && Boolean(onChangeText)}
        keyboardType={keyboardType}
        maxLength={maxLength}
        autoCapitalize={field.key === "brand" ? "words" : "none"}
        style={{
          minHeight: 52,
          borderWidth: 1,
          borderColor: theme.colors.border.default,
          borderRadius: theme.radius.lg,
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          color: theme.colors.text.primary,
          backgroundColor: theme.colors.surface.primary,
          fontSize: 16,
          opacity: editable && Boolean(onChangeText) ? 1 : theme.opacity.disabled,
        }}
      />
    </Stack>
  );
}

export function AddCardScenario({
  model,
  onSelectEntryMode,
  onSelectType,
  onChangeBrand,
  onChangeLast4,
  onSubmit,
  onBack,
}: AddCardScenarioProps) {
  const brandField = model.fields.find((field) => field.key === "brand");
  const last4Field = model.fields.find((field) => field.key === "last4");
  const balanceField = model.fields.find((field) => field.key === "balance");

  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Inline align="center" justify="space-between" gap="md">
        <Pressable accessibilityRole="button" onPress={onBack} disabled={model.loading}>
          <Text variant="label">‹ Back</Text>
        </Pressable>

        <Text variant="headingMedium">{model.title}</Text>

        <Text variant="label" color="secondary">
          1/3
        </Text>
      </Inline>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="lg">
        <Stack gap="xs">
          <Text variant="title">{model.detailsTitle}</Text>
          <Text variant="bodySmall" color="secondary">
            {model.subtitle}
          </Text>
        </Stack>

        <Inline gap="sm" align="stretch">
          {(["scan", "manual"] as AddCardEntryMode[]).map((mode) => (
            <SegmentedOption
              key={mode}
              label={mode === "scan" ? model.scanLabel : model.manualLabel}
              selected={model.entryMode === mode}
              disabled={model.loading}
              onPress={() => onSelectEntryMode(mode)}
            />
          ))}
        </Inline>

        <Stack gap="md">
          <Text variant="label">{model.typeTitle}</Text>

          <Inline gap="md" align="stretch">
            {model.typeOptions.map((option) => (
              <TypeOption
                key={option.value}
                label={option.label}
                description={option.description}
                selected={model.type === option.value}
                disabled={model.loading}
                onPress={() => onSelectType(option.value as AddCardType)}
              />
            ))}
          </Inline>
        </Stack>

        {brandField ? (
          <FormInput field={brandField} editable={!model.loading} onChangeText={onChangeBrand} />
        ) : null}

        {last4Field ? (
          <FormInput
            field={last4Field}
            editable={!model.loading}
            keyboardType="number-pad"
            maxLength={4}
            onChangeText={onChangeLast4}
          />
        ) : null}

        {balanceField ? (
          <FormInput field={balanceField} editable={false} keyboardType="decimal-pad" />
        ) : null}

        <Text variant="bodySmall" color="secondary">
          {model.helperText}
        </Text>

        <Button onPress={onSubmit} disabled={!model.validation.canSubmit}>
          {model.submitLabel}
        </Button>

        {model.loading ? (
          <Inline align="center" justify="center" gap="sm">
            <ActivityIndicator />
            <Text variant="label">{model.loadingLabel}</Text>
          </Inline>
        ) : null}
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
        <Text variant="title">{model.balanceTitle}</Text>
        <Text variant="bodySmall" color="secondary">
          {model.balanceValue}
        </Text>
      </Surface>
    </Stack>
  );
}
