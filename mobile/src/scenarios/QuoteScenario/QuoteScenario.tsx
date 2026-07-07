import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";

import {
  Badge,
  Button,
  ErrorState,
  FeeBreakdown,
  GiftCard,
  Inline,
  LoadingState,
  Stack,
  Surface,
  Text,
} from "@/src/design";

import type { QuoteScenarioProps, QuoteScenarioSummaryItem } from "./QuoteScenario.types";

type ScenarioFrameProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

function ScenarioFrame({ eyebrow, title, description, children, style }: ScenarioFrameProps) {
  return (
    <Surface variant="primary" padding="lg" radius="xl" gap="lg" style={style}>
      <Stack gap="xs">
        <Text variant="label" color="secondary">
          {eyebrow}
        </Text>

        <Text variant="displayMedium">{title}</Text>

        {description ? (
          <Text variant="bodySmall" color="secondary">
            {description}
          </Text>
        ) : null}
      </Stack>

      {children}
    </Surface>
  );
}

function SummaryPanel({ items }: { items: QuoteScenarioSummaryItem[] }) {
  if (items.length === 0) return null;

  return (
    <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
      <Text variant="title">Quote Details</Text>

      <Stack gap="md">
        {items.map((item) => (
          <Inline
            key={`${item.label}-${item.value}`}
            align="flex-start"
            justify="space-between"
            gap="md"
          >
            <Stack
              gap="xs"
              style={{
                flex: 1,
                minWidth: 0,
              }}
            >
              <Text
                variant="bodySmall"
                color="secondary"
                style={{
                  flexShrink: 1,
                }}
              >
                {item.label}
              </Text>

              {item.helperText ? (
                <Text
                  variant="caption"
                  color="tertiary"
                  style={{
                    flexShrink: 1,
                  }}
                >
                  {item.helperText}
                </Text>
              ) : null}
            </Stack>

            <Text
              variant="bodySmall"
              weight="700"
              align="right"
              style={{
                maxWidth: "42%",
                flexShrink: 1,
              }}
            >
              {item.value}
            </Text>
          </Inline>
        ))}
      </Stack>
    </Surface>
  );
}

function ReadyActions({
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: {
  confirmLabel: string;
  cancelLabel: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}) {
  return (
    <Stack gap="sm">
      <Button fullWidth onPress={onConfirm}>
        {confirmLabel}
      </Button>

      {onCancel ? (
        <Button variant="ghost" fullWidth onPress={onCancel}>
          {cancelLabel}
        </Button>
      ) : null}
    </Stack>
  );
}

export function QuoteScenario({
  status = "ready",

  title = "Your Quote",
  description = "Review your estimated XRP amount, fees, and quote timing before continuing.",
  eyebrow = "Quote",

  giftCard,
  feeRows,
  feeTotal,
  summaryItems = [],

  confirmLabel = "Continue",
  refreshQuoteLabel = "Get New Quote",
  cancelLabel = "Cancel",
  startKycLabel = "Start Verification",

  loadingTitle = "Preparing your quote",
  loadingDescription = "Checking exchange rate, fees, and provider availability.",
  errorTitle = "Unable to prepare quote",
  errorDescription = "We couldn't prepare your quote. Check your connection and try again.",

  expiredTitle = "Quote expired",
  expiredDescription = "Exchange rates and provider fees can change. Request a new quote to continue.",

  kycTitle = "Verification required",
  kycDescription = "This quote requires identity verification before conversion can continue.",
  kycHelperText = "Verification helps protect your account and keeps Deem compliant for higher-value conversions.",

  footer,

  onConfirm,
  onRefreshQuote,
  onCancel,
  onStartKyc,

  style,
}: QuoteScenarioProps) {
  if (status === "loading") {
    return (
      <ScenarioFrame eyebrow={eyebrow} title={title} description={description} style={style}>
        <LoadingState title={loadingTitle} description={loadingDescription} />
      </ScenarioFrame>
    );
  }

  if (status === "error") {
    return (
      <ScenarioFrame eyebrow={eyebrow} title={title} description={description} style={style}>
        <ErrorState
          title={errorTitle}
          description={errorDescription}
          action={<Button onPress={onRefreshQuote}>Retry</Button>}
          secondaryAction={
            onCancel ? (
              <Button variant="ghost" onPress={onCancel}>
                {cancelLabel}
              </Button>
            ) : null
          }
        />
      </ScenarioFrame>
    );
  }

  if (status === "expired") {
    return (
      <ScenarioFrame eyebrow={eyebrow} title={title} description={description} style={style}>
        <ErrorState
          title={expiredTitle}
          description={expiredDescription}
          action={<Button onPress={onRefreshQuote}>{refreshQuoteLabel}</Button>}
          secondaryAction={
            onCancel ? (
              <Button variant="ghost" onPress={onCancel}>
                {cancelLabel}
              </Button>
            ) : null
          }
        />
      </ScenarioFrame>
    );
  }

  if (status === "kycRequired") {
    return (
      <ScenarioFrame eyebrow={eyebrow} title={title} description={description} style={style}>
        <GiftCard {...giftCard} />

        <FeeBreakdown title="Quote Breakdown" rows={feeRows} total={feeTotal} />

        <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="lg">
          <Inline align="flex-start" justify="space-between">
            <Stack gap="xs" style={{ flex: 1 }}>
              <Text variant="title">{kycTitle}</Text>

              <Text variant="bodySmall" color="secondary">
                {kycDescription}
              </Text>
            </Stack>

            <Badge tone="warning">KYC</Badge>
          </Inline>

          <Surface variant="secondary" padding="md" radius="lg">
            <Text variant="caption" color="secondary">
              {kycHelperText}
            </Text>
          </Surface>

          <Stack gap="sm">
            <Button fullWidth onPress={onStartKyc}>
              {startKycLabel}
            </Button>

            {onCancel ? (
              <Button variant="ghost" fullWidth onPress={onCancel}>
                {cancelLabel}
              </Button>
            ) : null}
          </Stack>
        </Surface>

        {footer}
      </ScenarioFrame>
    );
  }

  return (
    <ScenarioFrame eyebrow={eyebrow} title={title} description={description} style={style}>
      <GiftCard {...giftCard} />

      <FeeBreakdown title="Quote Breakdown" rows={feeRows} total={feeTotal} />

      <SummaryPanel items={summaryItems} />

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="xs">
        <Text variant="title">Before you continue</Text>

        <Text variant="bodySmall" color="secondary">
          This is an estimate. Your gift card will not be converted until you confirm on the next
          screen. Final settlement may vary slightly based on provider timing and network
          conditions.
        </Text>
      </Surface>

      <ReadyActions
        confirmLabel={confirmLabel}
        cancelLabel={cancelLabel}
        onConfirm={onConfirm}
        onCancel={onCancel}
      />

      {footer}
    </ScenarioFrame>
  );
}
