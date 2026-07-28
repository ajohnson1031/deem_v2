import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { ChevronLeft, ChevronRight, Landmark, Pencil } from "lucide-react-native";

import { Button, Inline, Stack, Text, useTheme } from "@/src/design";
import type { BankAccountDto } from "@/src/lib/contracts";
import type { WithdrawShortcut } from "@/src/screens/withdraw";

import type { WithdrawScenarioProps } from "./WithdrawScenario.types";

const ink = "#0F172A";
const muted = "#94A3B8";
const secondary = "#64748B";
const border = "#E3E6EB";
const surfaceTint = "#F8FAFC";
const teal = "#14B8A6";
const error = "#EF4444";
const navyDeep = "#08132A";

// React Native's borderStyle: "dashed" is unreliable when only one edge's
// width is set (renders solid on iOS in many cases) — a row of small flex
// segments renders a dashed line reliably across platforms instead.
function DashedLine({ width, color }: { width: number; color: string }) {
  if (width <= 0) return null;

  const dashWidth = 5;
  const gap = 4;
  const count = Math.max(1, Math.floor(width / (dashWidth + gap)));

  return (
    <Inline gap="xs" style={{ width }}>
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          style={{ width: dashWidth, height: 2, borderRadius: 1, backgroundColor: color }}
        />
      ))}
    </Inline>
  );
}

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
        flex: 1,
        minHeight: 40,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: shortcut.selected ? teal : "#FFFFFF",
        borderWidth: 1,
        borderColor: shortcut.selected ? teal : border,
        opacity: disabled ? 0.48 : pressed ? 0.76 : 1,
      })}
    >
      <Text
        variant="label"
        style={{
          fontSize: 12.5,
          fontWeight: "800",
          color: shortcut.selected ? "#FFFFFF" : secondary,
        }}
      >
        {shortcut.label}
      </Text>
    </Pressable>
  );
}

function DestinationPicker({
  bankAccounts,
  selectedId,
  onSelect,
}: {
  bankAccounts: BankAccountDto[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <Stack gap="xs" style={{ marginTop: 10 }}>
      {bankAccounts.map((account) => {
        const selected = account.id === selectedId;

        return (
          <Pressable
            key={account.id}
            accessibilityRole="button"
            onPress={() => onSelect(account.id)}
            style={({ pressed }) => ({
              borderRadius: 12,
              borderWidth: 1,
              borderColor: selected ? teal : border,
              backgroundColor: selected ? "rgba(20,184,166,0.08)" : "#FFFFFF",
              padding: 12,
              opacity: pressed ? 0.8 : 1,
            })}
          >
            <Inline align="center" gap="md">
              <View
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  backgroundColor: navyDeep,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Landmark size={16} strokeWidth={2} color="#FFFFFF" />
              </View>
              <Stack gap="xxs" style={{ flex: 1 }}>
                <Text variant="label" style={{ fontSize: 13, fontWeight: "800", color: ink }}>
                  {account.displayLabel ?? account.provider ?? "Bank account"}
                </Text>
                <Text variant="bodySmall" style={{ fontSize: 11.5, color: secondary }}>
                  {account.isPrimary ? `${account.masked ?? ""} · Primary` : (account.masked ?? "")}
                </Text>
              </Stack>
            </Inline>
          </Pressable>
        );
      })}
    </Stack>
  );
}

export function WithdrawScenario({
  model,
  bankAccounts,
  onChangeAmount,
  onSelectShortcut,
  onSelectBankAccount,
  onReview,
  onBack,
}: WithdrawScenarioProps) {
  const theme = useTheme();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [amountRowWidth, setAmountRowWidth] = useState(0);
  const [amountFocused, setAmountFocused] = useState(false);

  const dashColor = model.amount.validationMessage ? error : amountFocused ? teal : border;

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

      <Inline
        align="center"
        justify="space-between"
        style={{
          backgroundColor: surfaceTint,
          borderWidth: 1,
          borderColor: border,
          borderRadius: 12,
          paddingHorizontal: 14,
          paddingVertical: 12,
        }}
      >
        <Text variant="bodySmall" style={{ color: secondary, fontSize: 11.5, fontWeight: "600" }}>
          {model.available.label}
        </Text>
        <Text variant="label" style={{ color: ink, fontSize: 14, fontWeight: "800" }}>
          {model.available.xrpValue}
        </Text>
      </Inline>

      <Stack align="center" gap="xs" style={{ paddingVertical: 6 }}>
        <View
          onLayout={(event) => setAmountRowWidth(event.nativeEvent.layout.width)}
          style={{ paddingBottom: 6 }}
        >
          <Inline align="center" gap="sm">
            <TextInput
              value={model.amount.value}
              onChangeText={onChangeAmount}
              onFocus={() => setAmountFocused(true)}
              onBlur={() => setAmountFocused(false)}
              keyboardType="decimal-pad"
              placeholder="0.00"
              placeholderTextColor={theme.colors.text.tertiary}
              style={{
                textAlign: "center",
                fontSize: 38,
                fontWeight: "800",
                color: ink,
                letterSpacing: -1,
                minWidth: 160,
              }}
            />
            <Pencil size={17} strokeWidth={2} color={muted} />
          </Inline>
        </View>
        <DashedLine width={amountRowWidth} color={dashColor} />
        <Text variant="bodySmall" style={{ color: teal, fontSize: 10.5, fontWeight: "700" }}>
          {model.amount.hint}
        </Text>
        <Text variant="bodySmall" style={{ color: secondary, fontSize: 12 }}>
          {model.amount.usdEstimateLabel}
        </Text>
        {model.amount.validationMessage ? (
          <Text variant="bodySmall" style={{ color: error, fontSize: 11.5, fontWeight: "700" }}>
            {model.amount.validationMessage}
          </Text>
        ) : null}
      </Stack>

      <Inline gap="sm">
        {model.shortcuts.map((shortcut) => (
          <ShortcutChip
            key={shortcut.key}
            shortcut={shortcut}
            disabled={model.state.loading}
            onPress={() => onSelectShortcut(shortcut.key)}
          />
        ))}
      </Inline>

      {model.destination ? (
        <Stack gap="xs">
          <Text
            variant="label"
            style={{ color: ink, fontSize: 12.5, fontWeight: "800", textTransform: "uppercase" }}
          >
            {model.destination.title}
          </Text>
          <Pressable
            accessibilityRole="button"
            disabled={!model.destination.tappable}
            onPress={() => setPickerOpen((open) => !open)}
            style={({ pressed }) => ({
              borderWidth: 1,
              borderColor: border,
              borderRadius: 12,
              padding: 12,
              opacity: pressed && model.destination?.tappable ? 0.8 : 1,
            })}
          >
            <Inline align="center" gap="md">
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  backgroundColor: navyDeep,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Landmark size={18} strokeWidth={2} color="#FFFFFF" />
              </View>
              <Stack gap="xxs" style={{ flex: 1 }}>
                <Text variant="label" style={{ fontSize: 13.5, fontWeight: "800", color: ink }}>
                  {model.destination.label}
                </Text>
                <Text variant="bodySmall" style={{ fontSize: 11.5, color: secondary }}>
                  {model.destination.helper}
                </Text>
              </Stack>
              {model.destination.tappable ? (
                <ChevronRight size={18} strokeWidth={2} color={muted} />
              ) : null}
            </Inline>
          </Pressable>

          {pickerOpen && model.destination.tappable ? (
            <DestinationPicker
              bankAccounts={bankAccounts}
              selectedId={model.selectedBankAccountId}
              onSelect={(id) => {
                onSelectBankAccount(id);
                setPickerOpen(false);
              }}
            />
          ) : null}
        </Stack>
      ) : null}

      {model.state.error ? (
        <Text variant="bodySmall" style={{ color: error, fontSize: 12 }}>
          {model.state.error}
        </Text>
      ) : null}

      <Stack gap="xs">
        <Button onPress={onReview} disabled={!model.actions.canReview} fullWidth>
          {model.actions.reviewLabel}
        </Button>
        {model.actions.disabledReason ? (
          <Text variant="bodySmall" color="secondary" align="center">
            {model.actions.disabledReason}
          </Text>
        ) : null}
      </Stack>
    </Stack>
  );
}
