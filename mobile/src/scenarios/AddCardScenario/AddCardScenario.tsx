import { ActivityIndicator, Pressable, TextInput, View } from "react-native";

import { Button, Inline, Stack, Surface, Text, useTheme } from "@/src/design";

import type { AddCardEntryMode, AddCardType } from "@/src/screens/addCard";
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
        borderRadius: theme.radius.lg,
        opacity: disabled ? theme.opacity.disabled : pressed ? theme.opacity.pressed : 1,
      })}
    >
      <Surface
        variant={selected ? "elevated" : "secondary"}
        padding="sm"
        radius="lg"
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
        borderRadius: theme.radius.lg,
        opacity: disabled ? theme.opacity.disabled : pressed ? theme.opacity.pressed : 1,
      })}
    >
      <Surface
        variant={selected ? "elevated" : "secondary"}
        padding="sm"
        radius="lg"
        border={selected ? "strong" : "default"}
      >
        <Text variant="label" align="center">
          {label}
        </Text>
      </Surface>
    </Pressable>
  );
}

function FormInput({
  label,
  value,
  placeholder,
  editable,
  keyboardType,
  maxLength,
  onChangeText,
}: {
  label: string;
  value: string;
  placeholder: string;
  editable: boolean;
  keyboardType?: "default" | "number-pad";
  maxLength?: number;
  onChangeText: (value: string) => void;
}) {
  const theme = useTheme();

  return (
    <Stack gap="sm">
      <Text variant="label">{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.text.tertiary}
        editable={editable}
        keyboardType={keyboardType}
        maxLength={maxLength}
        autoCapitalize={label === "Brand" ? "words" : "none"}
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
        }}
      />
    </Stack>
  );
}

function ScanFrame() {
  const theme = useTheme();

  return (
    <Surface variant="secondary" padding="xl" radius="xl" border="default">
      <View
        style={{
          height: 168,
          borderWidth: 1,
          borderColor: theme.colors.border.strong,
          borderRadius: theme.radius.lg,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <View
          style={{
            width: 168,
            height: 92,
            borderWidth: 2,
            borderColor: theme.colors.accent.primary,
            borderRadius: theme.radius.md,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text variant="label" color="secondary" align="center">
            Card scan area
          </Text>
        </View>
      </View>
    </Surface>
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
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="xs">
        <Text variant="headingMedium">{model.title}</Text>
        <Text color="secondary">{model.subtitle}</Text>
      </Stack>

      <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="lg">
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

        {model.entryMode === "scan" ? (
          <Stack gap="md">
            <ScanFrame />

            <Text variant="bodySmall" color="secondary" align="center">
              {model.helperText}
            </Text>
          </Stack>
        ) : null}

        <Stack gap="md">
          <Text variant="title">Card type</Text>

          <Inline gap="md" align="stretch">
            {model.typeOptions.map((option) => (
              <TypeOption
                key={option.value}
                label={option.label}
                selected={model.type === option.value}
                disabled={model.loading}
                onPress={() => onSelectType(option.value as AddCardType)}
              />
            ))}
          </Inline>
        </Stack>

        <FormInput
          label="Brand"
          value={model.brand}
          placeholder="Brand, e.g. Visa"
          editable={!model.loading}
          onChangeText={onChangeBrand}
        />

        <FormInput
          label="Last 4"
          value={model.last4}
          placeholder="Last 4 digits"
          editable={!model.loading}
          keyboardType="number-pad"
          maxLength={4}
          onChangeText={onChangeLast4}
        />

        <Button onPress={onSubmit} disabled={!model.validation.canSubmit}>
          {model.entryMode === "scan" && !model.loading ? "Scan Card" : model.submitLabel}
        </Button>

        {model.loading ? (
          <Inline align="center" justify="center" gap="sm">
            <ActivityIndicator />
            <Text variant="label">{model.loadingLabel}</Text>
          </Inline>
        ) : null}
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">What happens next</Text>

        <Stack gap="md">
          {model.instructions.map((instruction) => (
            <Stack key={instruction.title} gap="xs">
              <Text variant="label">{instruction.title}</Text>
              <Text variant="bodySmall" color="secondary">
                {instruction.description}
              </Text>
            </Stack>
          ))}
        </Stack>
      </Surface>

      <Button variant="secondary" onPress={onBack} disabled={model.loading}>
        Back
      </Button>
    </Stack>
  );
}
