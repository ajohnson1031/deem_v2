import { TextInput } from "react-native";

import { Button, Stack, Text, useTheme } from "@/src/design";
import type { CreateProfileField } from "@/src/screens/createProfile";

import type { CreateProfileScenarioProps } from "./CreateProfileScenario.types";

const ink = "#0F172A";
const secondary = "#64748B";
const muted = "#94A3B8";
const border = "#E3E6EB";
const surfaceTint = "#F8FAFC";

function Field({
  field,
  onChangeText,
  keyboardType,
}: {
  field: CreateProfileField;
  onChangeText: (value: string) => void;
  keyboardType?: "default" | "email-address";
}) {
  const theme = useTheme();

  return (
    <Stack gap="sm">
      <Text variant="label" style={{ color: secondary, fontSize: 12, fontWeight: "700" }}>
        {field.label}
      </Text>
      <TextInput
        value={field.value}
        onChangeText={onChangeText}
        placeholder={field.placeholder}
        placeholderTextColor={muted}
        keyboardType={keyboardType}
        autoCapitalize={keyboardType === "email-address" ? "none" : "words"}
        style={{
          minHeight: 48,
          borderWidth: 1,
          borderColor: border,
          borderRadius: 10,
          paddingHorizontal: theme.spacing.md,
          color: ink,
          backgroundColor: surfaceTint,
          fontSize: 14,
        }}
      />
    </Stack>
  );
}

export function CreateProfileScenario({
  model,
  onChangeFirstName,
  onChangeLastName,
  onChangeEmail,
  onContinue,
}: CreateProfileScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="xs">
        <Text variant="headingMedium" style={{ color: ink, fontSize: 24, fontWeight: "800" }}>
          {model.title}
        </Text>
        <Text variant="bodySmall" style={{ color: secondary, fontSize: 13, lineHeight: 19.5 }}>
          {model.subtitle}
        </Text>
      </Stack>

      <Stack gap="lg">
        <Field field={model.firstName} onChangeText={onChangeFirstName} />
        <Field field={model.lastName} onChangeText={onChangeLastName} />
        <Field field={model.email} onChangeText={onChangeEmail} keyboardType="email-address" />
      </Stack>

      {model.state.error ? (
        <Text variant="bodySmall" style={{ color: "#EF4444", fontSize: 12 }}>
          {model.state.error}
        </Text>
      ) : null}

      <Stack style={{ flex: 1 }} />

      <Button
        onPress={onContinue}
        disabled={!model.actions.canContinue}
        loading={model.state.loading}
        fullWidth
      >
        {model.actions.continueLabel}
      </Button>
    </Stack>
  );
}
