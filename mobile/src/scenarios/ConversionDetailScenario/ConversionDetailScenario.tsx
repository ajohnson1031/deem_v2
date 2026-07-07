import { ActivityIndicator, View } from "react-native";

import { ConversionStateCard, GroupedTimelineList } from "@/src/features/conversions";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";
import type {
  ConversionDetailBanner,
  ConversionDetailSummaryRow,
} from "@/src/screens/conversionDetail";
import type { ProgressStep } from "@/src/features/conversions";

import type { ConversionDetailScenarioProps } from "./ConversionDetailScenario.types";

function bannerBadgeTone(tone: ConversionDetailBanner["tone"]) {
  if (tone === "success") return "success";
  if (tone === "warning") return "warning";
  if (tone === "error") return "error";

  return "info";
}

function Banner({ banner }: { banner: ConversionDetailBanner }) {
  return (
    <Surface variant="secondary" padding="md" radius="xl" border="default" gap="sm">
      <Inline align="center" justify="space-between" gap="md">
        <Text variant="label" style={{ flex: 1 }}>
          {banner.title}
        </Text>

        <Badge tone={bannerBadgeTone(banner.tone)}>{banner.tone}</Badge>
      </Inline>

      <Text variant="bodySmall" color="secondary">
        {banner.message}
      </Text>
    </Surface>
  );
}

function DetailRow({ row }: { row: ConversionDetailSummaryRow }) {
  return (
    <Inline align="flex-start" justify="space-between" gap="md">
      <Stack gap="xs" style={{ flex: 1 }}>
        <Text color="secondary">{row.label}</Text>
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

function DetailSection({ title, rows }: { title: string; rows: ConversionDetailSummaryRow[] }) {
  return (
    <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
      <Text variant="title">{title}</Text>

      <Stack gap="md">
        {rows.map((row) => (
          <DetailRow key={row.label} row={row} />
        ))}
      </Stack>
    </Surface>
  );
}

function ProgressRing({ percent }: { percent: number }) {
  const clamped = Math.max(0, Math.min(percent, 100));

  return (
    <View
      style={{
        width: 148,
        height: 148,
        borderRadius: 74,
        borderWidth: 12,
        borderColor: "rgba(224, 242, 254, 0.16)",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          position: "absolute",
          width: 148,
          height: 148,
          borderRadius: 74,
          borderWidth: 12,
          borderTopColor: "#14B8A6",
          borderRightColor: clamped >= 25 ? "#14B8A6" : "transparent",
          borderBottomColor: clamped >= 50 ? "#14B8A6" : "transparent",
          borderLeftColor: clamped >= 75 ? "#14B8A6" : "transparent",
          transform: [{ rotate: "45deg" }],
        }}
      />

      <Text variant="headingMedium" align="center" style={{ color: "#FFFFFF" }}>
        {clamped}%
      </Text>
      <Text variant="bodySmall" align="center" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
        complete
      </Text>
    </View>
  );
}

function ChecklistStep({ step }: { step: ProgressStep }) {
  const marker = step.state === "done" ? "✓" : step.state === "current" ? "•" : "○";

  return (
    <Inline align="flex-start" gap="md">
      <Surface
        variant="elevated"
        padding="sm"
        radius="xl"
        border="default"
        style={{
          minWidth: 36,
          alignItems: "center",
          backgroundColor: step.state === "done" ? "#14B8A6" : undefined,
        }}
      >
        <Text
          variant="label"
          align="center"
          style={step.state === "done" ? { color: "#FFFFFF" } : null}
        >
          {marker}
        </Text>
      </Surface>

      <Stack gap="xs" style={{ flex: 1 }}>
        <Text variant="label">{step.title}</Text>
        <Text variant="bodySmall" color="secondary">
          {step.subtitle}
        </Text>
      </Stack>
    </Inline>
  );
}

export function ConversionDetailScenario({
  model,
  onRefresh,
  onGoHome,
  onStartAnother,
  onLinkBank,
  onViewReceipt,
}: ConversionDetailScenarioProps) {
  function onPrimaryAction() {
    if (model.actions.canShowReceipt) {
      onViewReceipt();
      return;
    }

    if (model.actions.canLinkBank) {
      onLinkBank();
      return;
    }

    onRefresh();
  }

  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="xs">
        <Text variant="headingMedium">{model.title}</Text>
        <Text color="secondary">{model.subtitle}</Text>
      </Stack>

      {model.banners.map((banner) => (
        <Banner key={`${banner.title}-${banner.message}`} banner={banner} />
      ))}

      {model.stateCard ? (
        <ConversionStateCard
          title={model.stateCard.title}
          message={model.stateCard.message}
          tone={model.stateCard.tone}
          primaryLabel={model.stateCard.primaryLabel}
          onPrimary={model.stateCard.primaryLabel === "Try again" ? onRefresh : onGoHome}
          secondaryLabel={model.stateCard.secondaryLabel}
          onSecondary={model.stateCard.secondaryLabel ? onGoHome : undefined}
        />
      ) : model.complete ? (
        <>
          <Surface
            variant="elevated"
            padding="xl"
            radius="xl"
            border="default"
            gap="lg"
            style={{
              backgroundColor: "#0B1331",
              borderColor: "rgba(224, 242, 254, 0.16)",
              alignItems: "center",
            }}
          >
            <View
              style={{
                width: 112,
                height: 112,
                borderRadius: 56,
                backgroundColor: "#14B8A6",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text variant="headingLarge" align="center" style={{ color: "#FFFFFF" }}>
                ✓
              </Text>
            </View>

            <Stack gap="xs" style={{ alignItems: "center" }}>
              <Text variant="title" align="center" style={{ color: "#FFFFFF" }}>
                {model.complete.title}
              </Text>
              <Text variant="headingMedium" align="center" style={{ color: "#FFFFFF" }}>
                {model.complete.xrpValue}
              </Text>
              <Text
                variant="bodySmall"
                align="center"
                style={{ color: "rgba(224, 242, 254, 0.72)" }}
              >
                {model.complete.subtitle}
              </Text>
            </Stack>

            <Surface
              variant="secondary"
              padding="md"
              radius="xl"
              border="default"
              style={{
                backgroundColor: "rgba(224, 242, 254, 0.10)",
                borderColor: "rgba(224, 242, 254, 0.12)",
              }}
            >
              <Text variant="label" align="center" style={{ color: "#FFFFFF" }}>
                Net receive {model.complete.amountLabel}
              </Text>
            </Surface>
          </Surface>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="xs">
            <Inline align="center" justify="space-between" gap="md">
              <Text variant="title">{model.complete.receiptStatusLabel}</Text>
              <Badge tone="success">Available</Badge>
            </Inline>

            <Text variant="bodySmall" color="secondary">
              {model.complete.receiptDescription}
            </Text>
          </Surface>

          <DetailSection title={model.sections.receiptTitle} rows={model.receiptRows} />

          <Button onPress={onViewReceipt}>{model.actions.primaryLabel}</Button>

          <Button variant="secondary" onPress={onGoHome}>
            {model.actions.secondaryLabel}
          </Button>
        </>
      ) : model.hero ? (
        <Surface
          variant="elevated"
          padding="xl"
          radius="xl"
          border="default"
          gap="lg"
          style={{
            backgroundColor: "#0B1331",
            borderColor: "rgba(224, 242, 254, 0.16)",
            alignItems: "center",
          }}
        >
          {model.hero.loading ? (
            <Inline align="center" justify="center" gap="sm">
              <ActivityIndicator />
              <Text variant="label" style={{ color: "#FFFFFF" }}>
                Loading conversion…
              </Text>
            </Inline>
          ) : (
            <>
              <ProgressRing percent={model.hero.percent} />

              <Stack gap="xs" style={{ alignItems: "center" }}>
                <Text variant="title" align="center" style={{ color: "#FFFFFF" }}>
                  {model.hero.headline}
                </Text>
                <Text
                  variant="bodySmall"
                  align="center"
                  style={{ color: "rgba(224, 242, 254, 0.72)" }}
                >
                  {model.hero.description}
                </Text>
                <Text
                  variant="bodySmall"
                  align="center"
                  style={{ color: "rgba(224, 242, 254, 0.72)" }}
                >
                  {model.hero.eta
                    ? `ETA ${model.hero.eta}`
                    : "ETA 3–5 minutes. You can leave this screen and return anytime."}
                </Text>
              </Stack>
            </>
          )}
        </Surface>
      ) : null}

      {model.flags.hasRenderableConversion && !model.complete ? (
        <>
          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">{model.sections.stepsTitle}</Text>

            <Stack gap="md">
              {model.steps.map((step) => (
                <ChecklistStep key={step.key} step={step} />
              ))}
            </Stack>
          </Surface>

          <DetailSection title={model.sections.summaryTitle} rows={model.summaryRows} />

          <DetailSection title={model.sections.payoutTitle} rows={model.payoutRows} />

          <DetailSection title={model.sections.receiptTitle} rows={model.receiptRows} />

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Text variant="title">{model.sections.updatesTitle}</Text>
            <GroupedTimelineList timeline={model.timeline} />
          </Surface>

          <Button onPress={onPrimaryAction}>{model.actions.primaryLabel}</Button>

          <Inline gap="md" wrap>
            <Button variant="secondary" onPress={onGoHome} style={{ flexGrow: 1 }}>
              {model.actions.secondaryLabel}
            </Button>

            <Button variant="secondary" onPress={onStartAnother} style={{ flexGrow: 1 }}>
              {model.actions.tertiaryLabel}
            </Button>
          </Inline>
        </>
      ) : null}
    </Stack>
  );
}
