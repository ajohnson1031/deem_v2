import { ActivityIndicator, Pressable, TextInput } from "react-native";

import { Badge, Button, Inline, Stack, Surface, Text, useTheme } from "@/src/design";

import type {
  QuoteConfirmBankOption,
  QuoteConfirmBanner,
  QuoteConfirmSummaryRow,
} from "@/src/screens/quoteConfirm";
import type { QuoteConfirmScenarioProps } from "./QuoteConfirmScenario.types";

function bannerToneToBadgeTone(tone: QuoteConfirmBanner["tone"]) {
  if (tone === "success") return "success";
  if (tone === "error") return "error";
  if (tone === "warning") return "warning";

  return "info";
}

function Banner({ banner }: { banner: QuoteConfirmBanner }) {
  return (
    <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
      <Inline align="center" justify="space-between" gap="md">
        <Text variant="title" style={{ flex: 1 }}>
          {banner.title}
        </Text>

        <Badge tone={bannerToneToBadgeTone(banner.tone)}>{banner.tone}</Badge>
      </Inline>

      <Text color="secondary">{banner.message}</Text>
    </Surface>
  );
}

function AmountInput({
  label,
  value,
  parsedLabel,
  helperText,
  minLabel,
  maxLabel,
  disabled,
  onChangeAmount,
}: {
  label: string;
  value: string;
  parsedLabel: string;
  helperText: string;
  minLabel: string;
  maxLabel: string;
  disabled: boolean;
  onChangeAmount: (value: string) => void;
}) {
  const theme = useTheme();

  return (
    <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
      <Stack gap="xs">
        <Text variant="title">{label}</Text>
        <Text variant="bodySmall" color="secondary">
          {helperText}
        </Text>
      </Stack>

      <TextInput
        value={value}
        onChangeText={onChangeAmount}
        keyboardType="decimal-pad"
        placeholder="25.00"
        placeholderTextColor={theme.colors.text.tertiary}
        editable={!disabled}
        style={{
          minHeight: 52,
          borderWidth: 1,
          borderColor: theme.colors.border.default,
          borderRadius: theme.radius.lg,
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          color: theme.colors.text.primary,
          backgroundColor: theme.colors.surface.primary,
          fontSize: 18,
          fontWeight: "800",
        }}
      />

      <Inline align="center" justify="space-between" gap="md">
        <Text variant="bodySmall" color="secondary">
          {parsedLabel}
        </Text>

        <Text variant="caption" color="tertiary">
          {minLabel} · {maxLabel}
        </Text>
      </Inline>
    </Surface>
  );
}

function SummaryRow({ row }: { row: QuoteConfirmSummaryRow }) {
  return (
    <Inline align="flex-start" justify="space-between" gap="md">
      <Stack gap="xs" style={{ flex: 1 }}>
        <Text variant="label">{row.label}</Text>
        {row.helper ? (
          <Text variant="bodySmall" color="secondary">
            {row.helper}
          </Text>
        ) : null}
      </Stack>

      <Text variant="label" align="right" style={{ flex: 1 }}>
        {row.value}
      </Text>
    </Inline>
  );
}

function BankOption({
  option,
  disabled,
  onSelectBank,
}: {
  option: QuoteConfirmBankOption;
  disabled: boolean;
  onSelectBank: (bankId: string) => void;
}) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{
        selected: option.selected,
        disabled,
      }}
      disabled={disabled}
      onPress={() => onSelectBank(option.id)}
      style={({ pressed }) => ({
        borderRadius: theme.radius.xl,
        opacity: disabled ? theme.opacity.disabled : pressed ? theme.opacity.pressed : 1,
      })}
    >
      <Surface
        variant={option.selected ? "elevated" : "secondary"}
        padding="md"
        radius="xl"
        border={option.selected ? "strong" : "default"}
        gap="xs"
      >
        <Inline align="center" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
            <Text variant="label">{option.label}</Text>

            {option.masked ? (
              <Text variant="bodySmall" color="secondary">
                •••• {option.masked}
              </Text>
            ) : null}
          </Stack>

          {option.selected ? <Badge tone="success">Selected</Badge> : null}
        </Inline>
      </Surface>
    </Pressable>
  );
}

export function QuoteConfirmScenario({
  model,
  quoteSummary,
  onChangeAmount,
  onGetQuote,
  onConfirm,
  onBack,
  onLinkBank,
  onSelectBank,
  onContinueWithoutBank,
}: QuoteConfirmScenarioProps) {
  const disabled = model.state.loadingQuote || model.state.loadingConvert;

  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="xs">
        <Text variant="headingMedium">{model.title}</Text>
        <Text color="secondary">{model.subtitle}</Text>
      </Stack>

      {model.banners.map((banner) => (
        <Banner key={`${banner.title}-${banner.message}`} banner={banner} />
      ))}

      <Surface variant="elevated" padding="xl" radius="xl" border="default" gap="lg">
        <Inline align="center" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="label">{model.card.title}</Text>
            <Text variant="bodySmall" color="secondary">
              {model.card.subtitle}
            </Text>
          </Stack>

          <Text variant="label" align="right">
            {model.card.amountLabel}
          </Text>
        </Inline>

        <Stack gap="xs">
          <Text color="secondary">{model.receive.label}</Text>
          <Text variant="headingMedium">{model.receive.value}</Text>
          <Text variant="bodySmall" color="secondary">
            {model.receive.helper}
          </Text>
        </Stack>
      </Surface>

      <AmountInput
        label={model.amount.label}
        value={model.amount.value}
        parsedLabel={model.amount.parsedLabel}
        helperText={model.amount.helperText}
        minLabel={model.amount.minLabel}
        maxLabel={model.amount.maxLabel}
        disabled={disabled}
        onChangeAmount={onChangeAmount}
      />

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Quote details</Text>

        <Stack gap="md">
          {model.rows.map((row) => (
            <SummaryRow key={row.label} row={row} />
          ))}
        </Stack>

        <Button onPress={onGetQuote} disabled={!model.actions.canRequestQuote}>
          {model.actions.getQuoteLabel}
        </Button>
      </Surface>

      {quoteSummary ? <Stack gap="md">{quoteSummary}</Stack> : null}

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Stack gap="xs">
          <Text variant="title">{model.bank.title}</Text>
          <Text color="secondary">{model.bank.description}</Text>
        </Stack>

        {model.bank.loading ? (
          <Inline align="center" justify="center" gap="sm">
            <ActivityIndicator />
            <Text variant="label">Loading linked banks…</Text>
          </Inline>
        ) : model.bank.options.length === 0 ? (
          <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">{model.bank.emptyTitle}</Text>
            <Text color="secondary">{model.bank.emptyDescription}</Text>

            <Button onPress={onLinkBank} disabled={disabled}>
              Link Bank
            </Button>
          </Surface>
        ) : (
          <Stack gap="md">
            {model.bank.options.map((option) => (
              <BankOption
                key={option.id}
                option={option}
                disabled={disabled}
                onSelectBank={onSelectBank}
              />
            ))}

            <Button variant="secondary" onPress={onContinueWithoutBank} disabled={disabled}>
              Continue without bank
            </Button>
          </Stack>
        )}
      </Surface>

      <Button onPress={onConfirm} disabled={disabled || !model.state.hasQuote}>
        {model.actions.confirmLabel}
      </Button>

      <Button variant="secondary" onPress={onBack} disabled={model.actions.backDisabled}>
        Back
      </Button>
    </Stack>
  );
}
