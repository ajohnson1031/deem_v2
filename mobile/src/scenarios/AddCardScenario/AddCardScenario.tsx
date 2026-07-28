import { AlertCircle, CheckCircle2, ChevronLeft, CreditCard, XCircle } from "lucide-react-native";
import { ActivityIndicator, Pressable, TextInput, View } from "react-native";
import Svg, { Defs, LinearGradient, Rect, Stop, Text as SvgText } from "react-native-svg";

import { Button, Inline, Stack, Surface, Text, useTheme } from "@/src/design";

import type { AddCardDetectedCard, AddCardField, AddCardType } from "@/src/screens/addCard";
import type { AddCardScenarioProps } from "./AddCardScenario.types";

const ink = "#0F172A";
const secondary = "#64748B";
const muted = "#94A3B8";
const border = "#E3E6EB";
const surfaceTint = "#F8FAFC";
const teal = "#14B8A6";
const tealTint = "#E6FAF8";
const error = "#EF4444";
const errorTint = "#FEF2F2";
const errorBorder = "#FECACA";
const amber = "#B45309";
const amberTint = "#FFF7ED";
const amberBorder = "#FDE68A";

function ScreenHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <Inline align="center" gap="sm">
      <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onBack} hitSlop={12}>
        <ChevronLeft size={22} strokeWidth={2.1} color={ink} />
      </Pressable>
      <Text variant="headingMedium">{title}</Text>
    </Inline>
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
  keyboardType?: "default" | "number-pad";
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
        placeholderTextColor={muted}
        editable={editable}
        keyboardType={keyboardType}
        maxLength={maxLength}
        autoCapitalize={field.key === "brand" ? "words" : "none"}
        style={{
          minHeight: 48,
          borderWidth: 1,
          borderColor: border,
          borderRadius: 10,
          paddingHorizontal: theme.spacing.md,
          color: ink,
          backgroundColor: "#FFFFFF",
          fontSize: 15,
        }}
      />
    </Stack>
  );
}

type ScanFrameTone = "idle" | "active" | "error";

function ScanFrame({ tone, title, body }: { tone: ScanFrameTone; title: string; body: string }) {
  const frameColor = tone === "active" ? teal : tone === "error" ? errorBorder : border;
  const frameBg = tone === "active" ? tealTint : tone === "error" ? errorTint : surfaceTint;
  const iconBg = tone === "active" ? teal : tone === "error" ? error : ink;

  return (
    <Surface
      variant="secondary"
      padding="xl"
      radius="lg"
      style={{
        borderWidth: 2,
        borderStyle: tone === "idle" ? "dashed" : "solid",
        borderColor: frameColor,
        backgroundColor: frameBg,
        alignItems: "center",
      }}
    >
      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: 14,
          backgroundColor: iconBg,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 10,
        }}
      >
        {tone === "error" ? (
          <XCircle size={24} strokeWidth={2} color="#FFFFFF" />
        ) : tone === "active" ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <CreditCard size={24} strokeWidth={2} color="#FFFFFF" />
        )}
      </View>

      <Text variant="label" align="center" style={{ fontSize: 15, fontWeight: "800", color: ink }}>
        {title}
      </Text>
      <Text
        variant="bodySmall"
        align="center"
        style={{ color: secondary, fontSize: 12, lineHeight: 17, marginTop: 4, maxWidth: 230 }}
      >
        {body}
      </Text>
    </Surface>
  );
}

function isVisaBrand(brand: string) {
  return brand.trim().toLowerCase().includes("visa");
}

function DetectedCardVisual({ card }: { card: AddCardDetectedCard }) {
  const visa = isVisaBrand(card.brand);
  const gradientId = "add-card-detected-gradient";
  const stops = visa
    ? [
        { offset: "0", stopColor: "#1E2A8A" },
        { offset: "0.6", stopColor: "#2946C4" },
        { offset: "1", stopColor: "#3A5CE0" },
      ]
    : [
        { offset: "0", stopColor: "#0B1331" },
        { offset: "1", stopColor: "#1E293B" },
      ];

  return (
    <View style={{ width: "100%", aspectRatio: 1.586, borderRadius: 16, overflow: "hidden" }}>
      <Svg width="100%" height="100%" viewBox="0 0 318 200" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            {stops.map((stop) => (
              <Stop key={stop.offset} offset={stop.offset} stopColor={stop.stopColor} />
            ))}
          </LinearGradient>
        </Defs>
        <Rect x={0} y={0} width={318} height={200} fill={`url(#${gradientId})`} rx={16} />
        <Rect x={20} y={30} width={40} height={30} rx={6} fill="#F6E4A6" />
        <SvgText
          x={20}
          y={120}
          fontFamily="Menlo, SFMono-Regular, monospace"
          fontSize={19}
          fontWeight="600"
          letterSpacing={2}
          fill="#FFFFFF"
        >
          •••• •••• •••• {card.last4}
        </SvgText>
        <SvgText
          x={20}
          y={175}
          fontFamily="Inter, sans-serif"
          fontSize={10}
          fontWeight="700"
          letterSpacing={0.5}
          fill="rgba(255,255,255,0.75)"
        >
          GIFT CARD
        </SvgText>
        {visa ? (
          <SvgText
            x={298}
            y={178}
            textAnchor="end"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontWeight="800"
            fontSize={20}
            letterSpacing={-0.5}
            fill="#FFFFFF"
          >
            VISA
          </SvgText>
        ) : null}
      </Svg>
    </View>
  );
}

function BalanceHero({
  card,
  maskedLabel,
  valueLabel,
}: {
  card: AddCardDetectedCard | null;
  maskedLabel: string;
  valueLabel: string;
}) {
  const visa = card ? isVisaBrand(card.brand) : false;

  return (
    <Inline
      align="center"
      gap="md"
      style={{
        backgroundColor: surfaceTint,
        borderWidth: 1,
        borderColor: border,
        borderRadius: 14,
        padding: 16,
      }}
    >
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 11,
          backgroundColor: ink,
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {visa ? (
          <Svg width={30} height={11} viewBox="0 0 48 16">
            <SvgText
              x={24}
              y={12}
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontStyle="italic"
              fontWeight="800"
              fontSize={14}
              fill="#FFFFFF"
              letterSpacing={-0.5}
            >
              VISA
            </SvgText>
          </Svg>
        ) : (
          <Text variant="label" style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "800" }}>
            {(card?.brand ?? "?").charAt(0).toUpperCase()}
          </Text>
        )}
      </View>

      <Stack gap="none" style={{ flex: 1, minWidth: 0 }}>
        <Text
          variant="label"
          numberOfLines={1}
          style={{ color: muted, fontSize: 12, fontWeight: "600" }}
        >
          {maskedLabel}
        </Text>
        <Text
          variant="headingMedium"
          style={{ color: ink, fontSize: 26, fontWeight: "800", marginTop: 2 }}
        >
          {valueLabel}
        </Text>
      </Stack>
    </Inline>
  );
}

function ErrorBanner({
  title,
  body,
  tone = "error",
}: {
  title: string;
  body: string;
  tone?: "error" | "info";
}) {
  const isInfo = tone === "info";

  return (
    <Inline
      align="flex-start"
      gap="sm"
      style={{
        backgroundColor: isInfo ? amberTint : errorTint,
        borderWidth: 1,
        borderColor: isInfo ? amberBorder : errorBorder,
        borderRadius: 12,
        padding: 14,
      }}
    >
      <AlertCircle
        size={18}
        strokeWidth={2}
        color={isInfo ? amber : error}
        style={{ flexShrink: 0, marginTop: 1 }}
      />
      <Stack gap="xs" style={{ flex: 1 }}>
        <Text
          variant="label"
          style={{
            color: isInfo ? amber : "#B91C1C",
            fontSize: 12.5,
            fontWeight: "700",
          }}
        >
          {title}
        </Text>
        <Text variant="bodySmall" style={{ color: "#92400E", fontSize: 11.5, lineHeight: 16 }}>
          {body}
        </Text>
      </Stack>
    </Inline>
  );
}

function DetectedBadge() {
  return (
    <Inline align="center" justify="center">
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
          backgroundColor: "#DCFCE7",
          borderRadius: 999,
          paddingHorizontal: 14,
          paddingVertical: 6,
        }}
      >
        <CheckCircle2 size={14} strokeWidth={2.5} color="#16A34A" />
        <Text variant="label" style={{ color: "#16A34A", fontSize: 12, fontWeight: "800" }}>
          Card detected
        </Text>
      </View>
    </Inline>
  );
}

export function AddCardScenario({
  model,
  onSelectType,
  onChangeBrand,
  onChangeLast4,
  onScanCard,
  onEnterManually,
  onCancelScan,
  onContinue,
  onRetry,
  onGoToQuote,
  onBack,
  onViewLinkedCard,
  onTryDifferentCard,
}: AddCardScenarioProps) {
  const brandField = model.manual.fields.find((field) => field.key === "brand");
  const last4Field = model.manual.fields.find((field) => field.key === "last4");

  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <ScreenHeader title={model.title} onBack={onBack} />

      {model.screenState === "scan" ? (
        <>
          <ScanFrame tone="idle" title={model.scan.title} body={model.scan.body} />

          <Inline gap="sm">
            <Button
              onPress={onScanCard}
              disabled={!model.actions.canSubmitPrimary}
              style={{ flex: 1 }}
            >
              {model.actions.primaryLabel}
            </Button>
            <Button variant="info" onPress={onEnterManually} style={{ flex: 1 }}>
              {model.actions.secondaryLabel}
            </Button>
          </Inline>
        </>
      ) : model.screenState === "scanning" ? (
        <>
          <ScanFrame tone="active" title={model.scanning.title} body={model.scanning.body} />

          <Button variant="secondary" onPress={onCancelScan} fullWidth>
            {model.actions.primaryLabel}
          </Button>
        </>
      ) : model.screenState === "detected" && model.detected.card ? (
        <>
          <DetectedBadge />
          <DetectedCardVisual card={model.detected.card} />
          <Text variant="bodySmall" align="center" style={{ color: secondary }}>
            {model.detected.body}
          </Text>

          <Button
            onPress={onContinue}
            disabled={!model.actions.canSubmitPrimary}
            loading={model.loading}
            fullWidth
          >
            {model.actions.primaryLabel}
          </Button>
        </>
      ) : model.screenState === "scanFailed" ? (
        <>
          <ScanFrame tone="error" title={model.scanFailed.title} body={model.scanFailed.body} />

          <Inline gap="sm">
            <Button
              onPress={onRetry}
              disabled={!model.actions.canSubmitPrimary}
              style={{ flex: 1 }}
            >
              {model.actions.primaryLabel}
            </Button>
            <Button variant="info" onPress={onEnterManually} style={{ flex: 1 }}>
              {model.actions.secondaryLabel}
            </Button>
          </Inline>
        </>
      ) : model.screenState === "manual" ? (
        <>
          <Stack gap="md">
            <Text variant="label">{model.manual.typeTitle}</Text>

            <Inline gap="md" align="stretch">
              {model.manual.typeOptions.map((option) => (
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

          <Button
            onPress={onContinue}
            disabled={!model.actions.canSubmitPrimary}
            loading={model.loading}
            fullWidth
          >
            {model.actions.primaryLabel}
          </Button>
        </>
      ) : model.screenState === "balanceReady" ? (
        <>
          <Text variant="label" style={{ fontSize: 13, fontWeight: "800", color: ink }}>
            {model.balanceReady.title}
          </Text>

          <BalanceHero
            card={model.detected.card}
            maskedLabel={model.balanceReady.maskedLabel}
            valueLabel={model.balanceReady.valueLabel}
          />

          <Button onPress={onGoToQuote} fullWidth>
            {model.actions.primaryLabel}
          </Button>
        </>
      ) : model.screenState === "balanceFailed" ? (
        <>
          <ErrorBanner title={model.balanceFailed.title} body={model.balanceFailed.body} />

          <Inline gap="sm">
            <Button
              onPress={onRetry}
              disabled={!model.actions.canSubmitPrimary}
              style={{ flex: 1 }}
            >
              {model.actions.primaryLabel}
            </Button>
            <Button variant="info" onPress={onEnterManually} style={{ flex: 1 }}>
              {model.actions.secondaryLabel}
            </Button>
          </Inline>
        </>
      ) : model.screenState === "alreadyLinked" ? (
        <>
          <ErrorBanner
            tone="info"
            title={model.alreadyLinked.title}
            body={model.alreadyLinked.body}
          />

          <Inline gap="sm">
            <Button
              onPress={onViewLinkedCard}
              disabled={!model.actions.canSubmitPrimary}
              style={{ flex: 1 }}
            >
              {model.actions.primaryLabel}
            </Button>
            <Button variant="info" onPress={onTryDifferentCard} style={{ flex: 1 }}>
              {model.actions.secondaryLabel}
            </Button>
          </Inline>
        </>
      ) : null}
    </Stack>
  );
}
