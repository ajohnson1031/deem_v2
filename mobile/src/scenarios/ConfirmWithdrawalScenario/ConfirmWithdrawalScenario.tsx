import { Pressable, View } from "react-native";
import { ChevronLeft } from "lucide-react-native";

import { Button, Inline, Stack, Text } from "@/src/design";

import type { ConfirmWithdrawalScenarioProps } from "./ConfirmWithdrawalScenario.types";

const ink = "#0F172A";
const secondary = "#64748B";
const border = "#E3E6EB";
const divider = "#E2E8F0";
const error = "#EF4444";

export function ConfirmWithdrawalScenario({
  model,
  onConfirm,
  onBack,
}: ConfirmWithdrawalScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Inline align="center" gap="sm">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={onBack}
          style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
        >
          <ChevronLeft size={22} strokeWidth={2.2} color={ink} />
        </Pressable>
        <Text variant="headingMedium" style={{ color: ink, fontSize: 19, fontWeight: "800" }}>
          {model.title}
        </Text>
      </Inline>

      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderWidth: 1,
          borderColor: border,
          borderRadius: 14,
          padding: 14,
        }}
      >
        {model.rows.map((row, index) => (
          <Inline
            key={row.label}
            align="center"
            justify="space-between"
            style={{
              paddingVertical: 9,
              borderBottomWidth: index === model.rows.length - 1 ? 0 : 1,
              borderBottomColor: divider,
            }}
          >
            <Text
              variant="bodySmall"
              style={{
                color: secondary,
                fontSize: row.emphasis ? 15 : 12.5,
                fontWeight: row.emphasis ? "800" : "500",
              }}
            >
              {row.label}
            </Text>
            <Text
              variant="label"
              align="right"
              style={{
                color: ink,
                fontSize: row.emphasis ? 15 : 13,
                fontWeight: row.emphasis ? "800" : "700",
              }}
            >
              {row.value}
            </Text>
          </Inline>
        ))}
      </View>

      {model.state.error ? (
        <Text variant="bodySmall" style={{ color: error, fontSize: 12 }}>
          {model.state.error}
        </Text>
      ) : null}

      <Button onPress={onConfirm} disabled={!model.actions.canConfirm} fullWidth>
        {model.actions.confirmLabel}
      </Button>
    </Stack>
  );
}
