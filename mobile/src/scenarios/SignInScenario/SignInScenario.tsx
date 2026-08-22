import { TextInput, View } from "react-native";

import { Button, Stack, Text, useTheme } from "@/src/design";

import type { SignInScenarioProps } from "./SignInScenario.types";

const navyMid = "#0F172A";
const navyDeep = "#08132A";
const teal = "#14B8A6";
const secondary = "#64748B";
const muted = "#94A3B8";
const border = "#E3E6EB";
const surfaceTint = "#F8FAFC";

function BrandMark() {
  return (
    <View
      style={{
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: navyMid,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          width: 20,
          height: 11,
          borderRadius: 6,
          backgroundColor: teal,
          transform: [{ rotate: "10deg" }],
        }}
      />
    </View>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType,
  secureText,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType: "phone-pad" | "number-pad";
  secureText?: boolean;
}) {
  const theme = useTheme();

  return (
    <Stack gap="sm">
      <Text variant="label" style={{ color: secondary, fontSize: 12, fontWeight: "700" }}>
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={muted}
        keyboardType={keyboardType}
        secureTextEntry={secureText}
        style={{
          minHeight: 48,
          borderWidth: 1,
          borderColor: border,
          borderRadius: 10,
          paddingHorizontal: theme.spacing.md,
          color: navyDeep,
          backgroundColor: surfaceTint,
          fontSize: 14,
        }}
      />
    </Stack>
  );
}

export function SignInScenario({
  model,
  onChangePhone,
  onChangeCode,
  onSubmit,
}: SignInScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <BrandMark />

      <Stack gap="xs">
        <Text variant="headingLarge" style={{ color: navyDeep, fontSize: 28, fontWeight: "800" }}>
          {model.title}
        </Text>
        <Text
          variant="bodySmall"
          style={{ color: secondary, fontSize: 13, lineHeight: 19.5, maxWidth: 280 }}
        >
          {model.subtitle}
        </Text>
      </Stack>

      <Stack gap="lg">
        <Field
          label={model.phone.label}
          placeholder={model.phone.placeholder}
          value={model.phone.value}
          onChangeText={onChangePhone}
          keyboardType="phone-pad"
        />
        <Field
          label={model.code.label}
          placeholder={model.code.placeholder}
          value={model.code.value}
          onChangeText={onChangeCode}
          keyboardType="number-pad"
          secureText
        />
      </Stack>

      {model.state.error ? (
        <Text variant="bodySmall" style={{ color: "#EF4444", fontSize: 12 }}>
          {model.state.error}
        </Text>
      ) : null}

      <View style={{ flex: 1 }} />

      <Button
        onPress={onSubmit}
        disabled={!model.actions.canSubmit}
        loading={model.state.loading}
        fullWidth
      >
        {model.actions.submitLabel}
      </Button>

      <Text
        variant="bodySmall"
        align="center"
        style={{ color: muted, fontSize: 11, lineHeight: 16.5 }}
      >
        {model.footnote}
      </Text>
    </Stack>
  );
}
