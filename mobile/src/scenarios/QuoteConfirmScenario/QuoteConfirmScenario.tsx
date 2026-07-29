import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { ChevronLeft, Pencil } from "lucide-react-native";

import { Badge, Button, Inline, Stack, Surface, Text, useTheme } from "@/src/design";
import { ProviderMark } from "@/src/features/conversions";
import { usdStringFromCents } from "@/src/features/quotes";

import type {
  QuoteConfirmBanner,
  QuoteConfirmPercentOption,
  QuoteConfirmSummaryRow,
} from "@/src/screens/quoteConfirm";
import type { QuoteConfirmScenarioProps } from "./QuoteConfirmScenario.types";

// React Native's borderStyle: "dashed" is unreliable when only one edge's
// width is set (renders solid on iOS in many cases) — a row of small flex
// segments renders a dashed line reliably across platforms instead. Mirrors
// WithdrawScenario's DashedLine (duplicated per this codebase's precedent of
// private per-file components rather than a shared one).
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

function ScreenHeader({ title, onBack }: { title: string; onBack: () => void }) {
  const theme = useTheme();

  return (
    <Inline align="center" gap="sm">
      <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onBack} hitSlop={12}>
        <ChevronLeft size={22} strokeWidth={2.1} color={theme.colors.text.primary} />
      </Pressable>
      <Text variant="headingMedium">{title}</Text>
    </Inline>
  );
}

function CardRow({
  brand,
  name,
  availableLabel,
}: {
  brand: string | null;
  name: string;
  availableLabel: string;
}) {
  return (
    <Inline align="center" gap="md">
      <ProviderMark brand={brand} width={44} height={32} />
      <Stack gap="none">
        <Text variant="label">{name}</Text>
        <Text variant="bodySmall" color="secondary">
          {availableLabel}
        </Text>
      </Stack>
    </Inline>
  );
}

function Banner({ banner }: { banner: QuoteConfirmBanner }) {
  return (
    <Surface variant="secondary" padding="md" radius="xl" border="default" gap="sm">
      <Inline align="center" justify="space-between" gap="md">
        <Text variant="label" style={{ flex: 1 }}>
          {banner.title}
        </Text>

        <Badge tone={banner.tone === "warning" ? "warning" : "info"}>{banner.tone}</Badge>
      </Inline>

      <Text variant="bodySmall" color="secondary">
        {banner.message}
      </Text>
    </Surface>
  );
}

function PercentPicker({
  options,
  disabled,
  onSelect,
}: {
  options: QuoteConfirmPercentOption[];
  disabled: boolean;
  onSelect: (cents: number) => void;
}) {
  const theme = useTheme();

  if (options.length === 0) return null;

  return (
    <Inline gap="sm">
      {options.map((option) => (
        <Pressable
          key={option.label}
          accessibilityRole="button"
          accessibilityState={{ selected: option.selected, disabled }}
          disabled={disabled}
          onPress={() => onSelect(option.cents)}
          style={({ pressed }) => ({
            flex: 1,
            minHeight: 40,
            borderRadius: theme.radius.md,
            borderWidth: 1,
            borderColor: option.selected
              ? theme.colors.accent.primary
              : theme.colors.border.default,
            backgroundColor: option.selected ? theme.colors.accent.primary : "transparent",
            alignItems: "center",
            justifyContent: "center",
            opacity: disabled ? theme.opacity.disabled : pressed ? theme.opacity.pressed : 1,
          })}
        >
          <Text
            variant="label"
            style={{
              fontSize: 12.5,
              fontWeight: "800",
              color: option.selected ? theme.colors.text.inverse : theme.colors.text.primary,
            }}
          >
            {option.label}
          </Text>
        </Pressable>
      ))}
    </Inline>
  );
}

function AmountBlock({
  value,
  hint,
  caption,
  validationMessage,
  percentOptions,
  disabled,
  onChangeAmount,
}: {
  value: string;
  hint: string;
  caption: string;
  validationMessage: string | null;
  percentOptions: QuoteConfirmPercentOption[];
  disabled: boolean;
  onChangeAmount: (value: string) => void;
}) {
  const theme = useTheme();
  const [rowWidth, setRowWidth] = useState(0);
  const [focused, setFocused] = useState(false);

  const dashColor = validationMessage
    ? theme.colors.status.error
    : focused
      ? theme.colors.accent.primary
      : theme.colors.border.default;

  return (
    <Stack gap="lg">
      <Stack align="center" gap="xs">
        <View
          onLayout={(event) => setRowWidth(event.nativeEvent.layout.width)}
          style={{ paddingBottom: 6 }}
        >
          <Inline align="center" gap="sm">
            <Text
              variant="headingMedium"
              style={{ fontSize: 32, fontWeight: "800", color: theme.colors.text.primary }}
            >
              $
            </Text>
            <TextInput
              value={value}
              onChangeText={onChangeAmount}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              keyboardType="decimal-pad"
              placeholder="0.00"
              placeholderTextColor={theme.colors.text.tertiary}
              editable={!disabled}
              style={{
                textAlign: "center",
                fontSize: 32,
                fontWeight: "800",
                color: theme.colors.text.primary,
                minWidth: 120,
              }}
            />
            <Pencil size={16} strokeWidth={2} color={theme.colors.text.tertiary} />
          </Inline>
        </View>
        <DashedLine width={rowWidth} color={dashColor} />
        <Text
          variant="bodySmall"
          style={{ color: theme.colors.accent.primary, fontSize: 10.5, fontWeight: "700" }}
        >
          {hint}
        </Text>
        <Text variant="bodySmall" color="secondary">
          {caption}
        </Text>
        {validationMessage ? (
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.status.error, fontSize: 11.5, fontWeight: "700" }}
          >
            {validationMessage}
          </Text>
        ) : null}
      </Stack>

      <PercentPicker
        options={percentOptions}
        disabled={disabled}
        onSelect={(cents) => onChangeAmount(usdStringFromCents(cents))}
      />
    </Stack>
  );
}

function SummaryRow({ row }: { row: QuoteConfirmSummaryRow }) {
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

export function QuoteConfirmScenario({
  model,
  onChangeAmount,
  onConfirm,
  onBack,
}: QuoteConfirmScenarioProps) {
  const disabled = model.state.loadingQuote;

  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <ScreenHeader title={model.title} onBack={onBack} />

      <CardRow
        brand={model.card.brand}
        name={model.card.name}
        availableLabel={model.card.availableLabel}
      />

      {model.banners.map((banner) => (
        <Banner key={`${banner.title}-${banner.message}`} banner={banner} />
      ))}

      <AmountBlock
        value={model.amount.value}
        hint={model.amount.hint}
        caption={model.amount.caption}
        validationMessage={model.amount.validationMessage}
        percentOptions={model.amount.percentOptions}
        disabled={disabled}
        onChangeAmount={onChangeAmount}
      />

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Stack gap="md">
          {model.rows.map((row) => (
            <SummaryRow key={row.label} row={row} />
          ))}
        </Stack>
      </Surface>

      <Button onPress={onConfirm} disabled={!model.actions.canConfirm} loading={disabled} fullWidth>
        {model.actions.primaryLabel}
      </Button>
    </Stack>
  );
}
