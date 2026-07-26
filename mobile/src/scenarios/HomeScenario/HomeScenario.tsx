import { MaterialIcons } from "@expo/vector-icons";
import { AlertCircle, BanknoteArrowDown, ChevronRight, SquareCheckBig } from "lucide-react-native";
import type { ReactNode } from "react";
import { ActivityIndicator, Pressable, useWindowDimensions, View } from "react-native";

import { MaskedNumberRow, ProviderMark, StatusPill } from "@/src/features/conversions";

import { HeroBalanceCard, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";

import type { HomeConversionPreview, HomeQuickAction } from "@/src/screens/home";
import type { HomeScenarioProps } from "./HomeScenario.types";

const figmaSsotNode = "53:2";
const figmaSsotName = "HOME - Light Mode Intermediate States";

const homeInk = "#0F172A";
const homeMuted = "#64748B";
const homeSurface = "#FFFFFF";
const homeTeal = "#14B8A6";
const homeError = "#EF4444";
const homeCardBorder = "#E3E6EB";
const homeSkeleton = "rgba(100,116,139,0.16)";
const homeSkeletonLight = "rgba(100,116,139,0.09)";

type HomeRenderState = "default" | "populated" | "loading" | "error";

type HomeMetrics = {
  compact: boolean;
  scale: number;
  contentMaxWidth: number;
  sectionLabelSize: number;
  heroHeight: number;
  heroLabelSize: number;
  heroAmountSize: number;
  heroCryptoSize: number;
  quickActionHeight: number;
  quickActionIconSize: number;
  actionLabelSize: number;
  sectionCardMinHeight: number;
  rowTitleSize: number;
  rowBodySize: number;
  rowAmountSize: number;
  statusSize: number;
  providerMarkSize: number;
  amountLineSize: number;
  pillTextSize: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function useHomeMetrics(): HomeMetrics {
  const { width } = useWindowDimensions();
  const contentMaxWidth = Math.min(Math.max(width - 32, 0), 390);
  const scale = clamp(contentMaxWidth / 364, 0.94, 1.08);
  const compact = contentMaxWidth < 350;

  return {
    compact,
    scale,
    contentMaxWidth,
    sectionLabelSize: Math.round(14 * scale),
    heroHeight: Math.round(138 * scale),
    heroLabelSize: Math.round(13 * scale),
    heroAmountSize: Math.round(34 * scale),
    heroCryptoSize: Math.round(15 * scale),
    quickActionHeight: Math.round(76 * scale),
    quickActionIconSize: Math.round(24 * scale),
    actionLabelSize: Math.round(13 * scale),
    sectionCardMinHeight: Math.round(112 * scale),
    rowTitleSize: Math.round(14 * scale),
    rowBodySize: Math.round(12 * scale),
    rowAmountSize: Math.round(14 * scale),
    statusSize: Math.round(12 * scale),
    providerMarkSize: Math.round(42 * scale),
    amountLineSize: Math.round(11.5 * scale),
    pillTextSize: Math.round(10.5 * scale),
  };
}

function SectionLabel({ children, metrics }: { children: string; metrics: HomeMetrics }) {
  return (
    <Text
      variant="label"
      style={{
        color: homeInk,
        fontSize: metrics.sectionLabelSize,
        lineHeight: Math.round(metrics.sectionLabelSize * 1.25),
        fontWeight: 800,
        letterSpacing: -0.1,
      }}
    >
      {children}
    </Text>
  );
}

function SkeletonLine({ width, height = 8 }: { width: number | `${number}%`; height?: number }) {
  return (
    <View
      style={{
        width,
        height,
        borderRadius: 999,
        backgroundColor: homeSkeleton,
      }}
    />
  );
}

function HomeHeroBalanceCard({
  model,
  state,
  metrics,
  onPress,
}: {
  model: HomeScenarioProps["model"];
  state: HomeRenderState;
  metrics: HomeMetrics;
  onPress: () => void;
}) {
  return (
    <HeroBalanceCard
      label={model.balance.label}
      primaryValue={model.balance.fiatValue}
      secondaryValue={model.balance.cryptoValue}
      tone={model.balance.hasFundedBalance ? "up" : "flat"}
      loading={state === "loading"}
      minHeight={metrics.heroHeight}
      labelFontSize={metrics.heroLabelSize}
      primaryFontSize={metrics.heroAmountSize}
      secondaryFontSize={metrics.heroCryptoSize}
      onPress={onPress}
      accessibilityLabel="Open Wallet"
    />
  );
}

function quickActionIcon(action: HomeQuickAction, loading: boolean, metrics: HomeMetrics) {
  if (loading) return <ActivityIndicator size="small" />;

  if (action.key === "addCard") {
    return <MaterialIcons name="add-card" size={metrics.quickActionIconSize} color={homeTeal} />;
  }

  if (action.key === "withdraw") {
    return (
      <BanknoteArrowDown size={metrics.quickActionIconSize} strokeWidth={2.1} color={homeTeal} />
    );
  }

  return <MaterialIcons name="add-card" size={metrics.quickActionIconSize} color={homeTeal} />;
}

function HomeQuickActionCard({
  action,
  loading,
  metrics,
  onPress,
}: {
  action: HomeQuickAction;
  loading: boolean;
  metrics: HomeMetrics;
  onPress: () => void;
}) {
  return (
    <Surface
      variant="elevated"
      padding="none"
      radius="lg"
      border="default"
      style={{
        flex: 1,
        minWidth: 0,
        minHeight: metrics.quickActionHeight,
        borderRadius: 12,
        borderColor: homeCardBorder,
        ...visualTokens.cards.subtleShadow,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={action.label}
        accessibilityHint={action.description}
        disabled={loading}
        onPress={onPress}
        style={({ pressed }) => ({
          minHeight: metrics.quickActionHeight,
          alignItems: "center",
          justifyContent: "center",
          gap: Math.round(6 * metrics.scale),
          opacity: pressed ? 0.72 : loading ? 0.58 : 1,
        })}
      >
        {quickActionIcon(action, loading, metrics)}
        <Text
          variant="label"
          align="center"
          numberOfLines={1}
          style={{
            color: homeInk,
            fontSize: metrics.actionLabelSize,
            lineHeight: Math.round(metrics.actionLabelSize * 1.25),
            fontWeight: 800,
            letterSpacing: -0.15,
          }}
        >
          {action.label}
        </Text>
      </Pressable>
    </Surface>
  );
}

function SectionCard({ children }: { children: ReactNode; metrics: HomeMetrics }) {
  return (
    <Surface
      variant="elevated"
      padding="md"
      radius="lg"
      border="default"
      style={{
        borderRadius: 14,
        borderColor: homeCardBorder,
        backgroundColor: homeSurface,
        ...visualTokens.cards.subtleShadow,
      }}
    >
      {children}
    </Surface>
  );
}

function ConversionAmountLine({
  amountLabel,
  metrics,
}: {
  amountLabel: string | null;
  metrics: HomeMetrics;
}) {
  if (!amountLabel) return null;

  return (
    <Text
      variant="label"
      numberOfLines={1}
      ellipsizeMode="tail"
      style={{
        color: homeMuted,
        fontSize: metrics.amountLineSize,
        lineHeight: Math.round(metrics.amountLineSize * 1.3),
        fontWeight: 600,
      }}
    >
      {amountLabel}
    </Text>
  );
}

function ConversionInlineAction({
  hint,
  actionLabel,
  danger,
  metrics,
  onPress,
}: {
  hint: string;
  actionLabel: string;
  danger?: boolean;
  metrics: HomeMetrics;
  onPress: () => void;
}) {
  return (
    <Inline
      align="center"
      justify="space-between"
      gap="sm"
      style={{
        marginTop: Math.round(12 * metrics.scale),
        paddingTop: Math.round(12 * metrics.scale),
        borderTopWidth: 1,
        borderTopColor: "#E2E8F0",
      }}
    >
      <Text
        variant="label"
        style={{ color: homeMuted, fontSize: metrics.amountLineSize, fontWeight: 500, flex: 1 }}
      >
        {hint}
      </Text>

      <Pressable accessibilityRole="button" accessibilityLabel={actionLabel} onPress={onPress}>
        <Text
          variant="label"
          style={{
            color: danger ? homeError : "#079A94",
            fontSize: metrics.rowBodySize,
            fontWeight: "800",
          }}
        >
          {actionLabel}
        </Text>
      </Pressable>
    </Inline>
  );
}

function ProgressTrack({ percent, metrics }: { percent: number | null; metrics: HomeMetrics }) {
  const hasPercent = typeof percent === "number";
  const width = hasPercent ? `${clamp(percent, 0, 100)}%` : "35%";

  return (
    <View
      style={{
        marginTop: Math.round(14 * metrics.scale),
        height: 6,
        borderRadius: 999,
        backgroundColor: "rgba(100,116,139,0.14)",
        overflow: "hidden",
      }}
    >
      <View
        style={{
          height: "100%",
          width: width as `${number}%`,
          borderRadius: 999,
          backgroundColor: hasPercent ? "#2563EB" : "#F59E0B",
          opacity: hasPercent ? 1 : 0.55,
        }}
      />
    </View>
  );
}

function ProgressMeta({
  percent,
  etaLabel,
  metrics,
}: {
  percent: number | null;
  etaLabel: string | null;
  metrics: HomeMetrics;
}) {
  return (
    <Inline
      align="center"
      justify="space-between"
      style={{ marginTop: Math.round(8 * metrics.scale) }}
    >
      <Text
        variant="label"
        style={{ color: homeMuted, fontSize: metrics.rowBodySize, fontWeight: 500 }}
      >
        {typeof percent === "number" ? `${Math.round(percent)}% complete` : "Processing"}
      </Text>
      <Text
        variant="label"
        style={{ color: homeMuted, fontSize: metrics.rowBodySize, fontWeight: 500 }}
      >
        {etaLabel ?? "—"}
      </Text>
    </Inline>
  );
}

function ConversionCardLeft({
  preview,
  metrics,
}: {
  preview: HomeConversionPreview;
  metrics: HomeMetrics;
}) {
  // Matches the mock exactly: the provider mark is only muted while a
  // conversion is still actively moving or blocked (processing/pending/
  // action). Completed and failed conversions are both "done" processing —
  // one successfully, one not — so both render at full opacity.
  const muted =
    preview.tone === "processing" || preview.tone === "pending" || preview.tone === "action";

  return (
    <Inline align="center" gap="md" style={{ flex: 1, minWidth: 0 }}>
      <ProviderMark brand={preview.provider} size={metrics.providerMarkSize} muted={muted} />

      <Stack gap="xxs" style={{ flex: 1, minWidth: 0 }}>
        <MaskedNumberRow last4={preview.last4} />
        <ConversionAmountLine amountLabel={preview.amountLabel} metrics={metrics} />
      </Stack>
    </Inline>
  );
}

function LatestConversionCard({
  preview,
  metrics,
  onPress,
}: {
  preview: HomeConversionPreview;
  metrics: HomeMetrics;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="View conversion details"
      onPress={onPress}
    >
      <SectionCard metrics={metrics}>
        <Inline align="center" justify="space-between" gap="md">
          <ConversionCardLeft preview={preview} metrics={metrics} />
          <ChevronRight size={20} strokeWidth={2.1} color={homeMuted} style={{ flexShrink: 0 }} />
        </Inline>
      </SectionCard>
    </Pressable>
  );
}

function InProgressConversionCard({
  preview,
  metrics,
  onPress,
  onLinkBank,
}: {
  preview: HomeConversionPreview;
  metrics: HomeMetrics;
  onPress: () => void;
  onLinkBank: () => void;
}) {
  const showProgress = preview.tone === "processing" || preview.tone === "pending";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="View conversion details"
      onPress={onPress}
    >
      <SectionCard metrics={metrics}>
        <Inline align="flex-start" justify="space-between" gap="md">
          <ConversionCardLeft preview={preview} metrics={metrics} />
          <StatusPill
            label={preview.pillLabel}
            tone={preview.pillTone}
            fontSize={metrics.pillTextSize}
          />
        </Inline>

        {showProgress ? (
          <>
            <ProgressTrack percent={preview.percent} metrics={metrics} />
            <ProgressMeta percent={preview.percent} etaLabel={preview.etaLabel} metrics={metrics} />
          </>
        ) : null}

        {preview.tone === "action" ? (
          <ConversionInlineAction
            hint={preview.failureReason ?? "Link a bank account to continue"}
            actionLabel="Link Account →"
            metrics={metrics}
            onPress={onLinkBank}
          />
        ) : null}

        {preview.tone === "error" ? (
          <ConversionInlineAction
            hint={preview.failureReason ?? "This conversion needs your attention."}
            actionLabel="Review →"
            danger
            metrics={metrics}
            onPress={onPress}
          />
        ) : null}
      </SectionCard>
    </Pressable>
  );
}

function EmptyStateRow({
  title,
  body,
  metrics,
}: {
  title: string;
  body: string;
  metrics: HomeMetrics;
}) {
  const tileSize = metrics.providerMarkSize;

  return (
    <Inline align="center" gap="md">
      <View
        style={{
          width: tileSize,
          height: tileSize,
          borderRadius: 11,
          borderWidth: 1,
          borderStyle: "dashed",
          borderColor: "rgba(100,116,139,0.48)",
          backgroundColor: "#F8FAFC",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <SquareCheckBig size={20} strokeWidth={2} color={homeMuted} />
      </View>

      <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
        <Text
          variant="label"
          style={{
            color: homeInk,
            fontSize: metrics.rowTitleSize,
            lineHeight: Math.round(metrics.rowTitleSize * 1.32),
            fontWeight: 700,
          }}
        >
          {title}
        </Text>
        <Text
          variant="bodySmall"
          color="secondary"
          style={{
            fontSize: metrics.rowBodySize,
            lineHeight: Math.round(metrics.rowBodySize * 1.45),
            fontWeight: 500,
          }}
        >
          {body}
        </Text>
      </Stack>
    </Inline>
  );
}

function LoadingSectionCard({ metrics }: { metrics: HomeMetrics }) {
  const tileSize = metrics.providerMarkSize;

  return (
    <SectionCard metrics={metrics}>
      <Inline align="center" justify="space-between" gap="md">
        <Inline align="center" gap="md" style={{ flex: 1, minWidth: 0 }}>
          <View
            style={{
              width: tileSize,
              height: tileSize,
              borderRadius: 11,
              backgroundColor: homeSkeletonLight,
              flexShrink: 0,
            }}
          />

          <Stack gap="sm" style={{ flex: 1, minWidth: 0 }}>
            <SkeletonLine width={90} height={10} />
            <SkeletonLine width={130} height={10} />
          </Stack>
        </Inline>

        <View
          style={{
            width: 64,
            height: 20,
            borderRadius: 999,
            backgroundColor: homeSkeletonLight,
            flexShrink: 0,
          }}
        />
      </Inline>
    </SectionCard>
  );
}

function RetryButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Retry"
      onPress={onPress}
      style={({ pressed }) => ({
        marginTop: 10,
        paddingHorizontal: 16,
        height: 36,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "flex-start",
        backgroundColor: homeTeal,
        opacity: pressed ? 0.78 : 1,
      })}
    >
      <Text
        variant="label"
        style={{
          color: "#FFFFFF",
          fontSize: 12,
          fontWeight: 800,
        }}
      >
        Retry
      </Text>
    </Pressable>
  );
}

function ErrorSectionCard({
  title,
  metrics,
  onRetry,
}: {
  title: string;
  metrics: HomeMetrics;
  onRetry: () => void;
}) {
  const tileSize = metrics.providerMarkSize;

  return (
    <SectionCard metrics={metrics}>
      <Inline align="flex-start" gap="md">
        <View
          style={{
            width: tileSize,
            height: tileSize,
            borderRadius: 11,
            backgroundColor: "#FEF2F2",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <AlertCircle size={20} strokeWidth={2} color={homeError} />
        </View>

        <Stack gap="xs" style={{ flex: 1, minWidth: 0, alignItems: "flex-start" }}>
          <Text
            variant="label"
            style={{
              color: homeInk,
              fontSize: metrics.rowTitleSize,
              lineHeight: Math.round(metrics.rowTitleSize * 1.3),
              fontWeight: 700,
            }}
          >
            {title}
          </Text>
          <Text
            variant="bodySmall"
            color="secondary"
            style={{
              fontSize: metrics.rowBodySize,
              lineHeight: Math.round(metrics.rowBodySize * 1.45),
              fontWeight: 500,
            }}
          >
            Something went wrong.
          </Text>

          <RetryButton onPress={onRetry} />
        </Stack>
      </Inline>
    </SectionCard>
  );
}

function LatestConversionSection({
  state,
  model,
  metrics,
  onRefresh,
  onSelectConversion,
}: {
  state: HomeRenderState;
  model: HomeScenarioProps["model"];
  metrics: HomeMetrics;
  onRefresh: () => void;
  onSelectConversion: (id: string) => void;
}) {
  return (
    <Stack gap="sm">
      <Inline align="center" justify="space-between">
        <SectionLabel metrics={metrics}>Latest Conversion</SectionLabel>
        {state === "populated" && model.recentConversion?.timestampLabel ? (
          <Text
            variant="label"
            style={{ color: homeMuted, fontSize: metrics.amountLineSize, fontWeight: 500 }}
          >
            {model.recentConversion.timestampLabel}
          </Text>
        ) : null}
      </Inline>

      {state === "error" ? (
        <ErrorSectionCard
          title="Unable to load conversions"
          metrics={metrics}
          onRetry={onRefresh}
        />
      ) : state === "loading" ? (
        <LoadingSectionCard metrics={metrics} />
      ) : model.recentConversion ? (
        <LatestConversionCard
          preview={model.recentConversion}
          metrics={metrics}
          onPress={() => {
            if (model.recentConversion?.id) onSelectConversion(model.recentConversion.id);
          }}
        />
      ) : (
        <SectionCard metrics={metrics}>
          <EmptyStateRow
            title="No conversions completed"
            body="Your latest conversion will appear here."
            metrics={metrics}
          />
        </SectionCard>
      )}
    </Stack>
  );
}

function ConversionInProgressSection({
  state,
  model,
  metrics,
  onRefresh,
  onSelectConversion,
  onLinkBank,
}: {
  state: HomeRenderState;
  model: HomeScenarioProps["model"];
  metrics: HomeMetrics;
  onRefresh: () => void;
  onSelectConversion: (id: string) => void;
  onLinkBank: (id?: string) => void;
}) {
  return (
    <Stack gap="sm">
      <SectionLabel metrics={metrics}>Conversion in Progress</SectionLabel>

      {state === "error" ? (
        <ErrorSectionCard
          title="Unable to load conversions"
          metrics={metrics}
          onRetry={onRefresh}
        />
      ) : state === "loading" ? (
        <LoadingSectionCard metrics={metrics} />
      ) : model.inProgressConversion ? (
        <InProgressConversionCard
          preview={model.inProgressConversion}
          metrics={metrics}
          onPress={() => {
            if (model.inProgressConversion?.id) onSelectConversion(model.inProgressConversion.id);
          }}
          onLinkBank={() => onLinkBank(model.inProgressConversion?.id)}
        />
      ) : (
        <SectionCard metrics={metrics}>
          <EmptyStateRow
            title="No conversions in progress"
            body="Start a conversion to see progress here."
            metrics={metrics}
          />
        </SectionCard>
      )}
    </Stack>
  );
}

function getHomeRenderState(model: HomeScenarioProps["model"]): HomeRenderState {
  if (model.loadError) return "error";
  if (model.loading) return "loading";
  if (model.recentConversion || model.inProgressConversion) return "populated";

  return "default";
}

export function HomeScenario({
  model,
  onQuickAction,
  onRefresh,
  onSelectConversion,
  onLinkBank,
  onOpenWallet,
}: HomeScenarioProps) {
  const metrics = useHomeMetrics();
  const state = getHomeRenderState(model);

  return (
    <Stack
      gap={metrics.compact ? "sm" : "md"}
      style={{
        flex: 1,
        width: "100%",
        maxWidth: metrics.contentMaxWidth,
        alignSelf: "center",
        backgroundColor: visualTokens.screen.background,
        paddingTop: 0,
      }}
    >
      <HomeHeroBalanceCard model={model} state={state} metrics={metrics} onPress={onOpenWallet} />

      <Stack gap="sm">
        <SectionLabel metrics={metrics}>Quick Actions</SectionLabel>

        <Inline gap="sm" wrap={false} style={{ width: "100%" }}>
          {model.quickActions.map((action) => (
            <HomeQuickActionCard
              key={action.key}
              action={action}
              loading={state === "loading"}
              metrics={metrics}
              onPress={() => onQuickAction(action.key)}
            />
          ))}
        </Inline>
      </Stack>

      <LatestConversionSection
        state={state}
        model={model}
        metrics={metrics}
        onRefresh={onRefresh}
        onSelectConversion={onSelectConversion}
      />
      <ConversionInProgressSection
        state={state}
        model={model}
        metrics={metrics}
        onRefresh={onRefresh}
        onSelectConversion={onSelectConversion}
        onLinkBank={onLinkBank}
      />

      {state === "loading" ? (
        <Inline align="center" justify="center" gap="sm">
          <ActivityIndicator />
          <Text color="secondary">Loading account…</Text>
        </Inline>
      ) : null}

      <Text
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
      >
        Figma SSoT {figmaSsotNode} {figmaSsotName}
      </Text>
    </Stack>
  );
}
