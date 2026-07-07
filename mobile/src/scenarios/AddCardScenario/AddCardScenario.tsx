import { ActivityIndicator, Pressable, TextInput, View } from "react-native";

import { Badge, Button, Inline, Stack, Surface, Text, useTheme } from "@/src/design";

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

function ReticleCorner({
  horizontal,
  vertical,
}: {
  horizontal: "left" | "right";
  vertical: "top" | "bottom";
}) {
  return (
    <View
      style={{
        position: "absolute",
        [horizontal]: 0,
        [vertical]: 0,
        width: 34,
        height: 34,
        borderColor: "#FFFFFF",
        borderTopWidth: vertical === "top" ? 3 : 0,
        borderBottomWidth: vertical === "bottom" ? 3 : 0,
        borderLeftWidth: horizontal === "left" ? 3 : 0,
        borderRightWidth: horizontal === "right" ? 3 : 0,
      }}
    />
  );
}

function ScanReticle({
  title,
  description,
  helperText,
}: {
  title: string;
  description: string;
  helperText: string;
}) {
  return (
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
      <Stack gap="xs">
        <Text variant="title" style={{ color: "#FFFFFF" }}>
          {title}
        </Text>
        <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
          {description}
        </Text>
      </Stack>

      <View
        style={{
          height: 236,
          borderRadius: 24,
          borderWidth: 1,
          borderColor: "rgba(224, 242, 254, 0.18)",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: "82%",
            height: 132,
            borderRadius: 18,
            position: "relative",
          }}
        >
          <ReticleCorner horizontal="left" vertical="top" />
          <ReticleCorner horizontal="right" vertical="top" />
          <ReticleCorner horizontal="left" vertical="bottom" />
          <ReticleCorner horizontal="right" vertical="bottom" />

          <View
            style={{
              position: "absolute",
              left: 24,
              right: 24,
              top: "50%",
              height: 2,
              backgroundColor: "rgba(20, 184, 166, 0.72)",
            }}
          />
        </View>

        <View
          style={{
            position: "absolute",
            bottom: 18,
            left: 18,
            right: 18,
          }}
        >
          <Text variant="bodySmall" align="center" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
            {helperText}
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

      <Text variant="bodySmall" color="secondary">
        {model.subtitle}
      </Text>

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
        <Stack gap="lg">
          <ScanReticle
            title={model.scanTitle}
            description={model.scanDescription}
            helperText={model.helperText}
          />

          <Button onPress={onSubmit} disabled={!model.validation.canSubmit}>
            {model.submitLabel}
          </Button>
        </Stack>
      ) : (
        <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="lg">
          <Stack gap="xs">
            <Text variant="title">{model.detailsTitle}</Text>
            <Text variant="bodySmall" color="secondary">
              {model.helperText}
            </Text>
          </Stack>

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

          <Button onPress={onSubmit} disabled={!model.validation.canSubmit}>
            {model.submitLabel}
          </Button>
        </Surface>
      )}

      {model.loading ? (
        <Inline align="center" justify="center" gap="sm">
          <ActivityIndicator />
          <Text variant="label">{model.loadingLabel}</Text>
        </Inline>
      ) : null}

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
        <Inline align="center" justify="space-between" gap="md">
          <Text variant="title">{model.balanceTitle}</Text>
          <Badge tone={model.loading ? "warn" : "neutral"}>{model.balanceStatusLabel}</Badge>
        </Inline>

        <Text variant="bodySmall" color="secondary">
          {model.balanceValue}
        </Text>
      </Surface>
    </Stack>
  );
}
