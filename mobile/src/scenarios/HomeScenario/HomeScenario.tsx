import type { ReactNode } from "react";

import { ActivityIndicator, Pressable, useWindowDimensions, View } from "react-native";
import { AlertCircle, ArrowDown, ChevronRight, CreditCard, Plus } from "lucide-react-native";

import { Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";

import type { HomeQuickAction } from "@/src/screens/home";
import type { HomeScenarioProps } from "./HomeScenario.types";

const figmaSsotNode = "53:2";
const figmaSsotName = "HOME - Light Mode Intermediate States";

const homeInk = "#0F172A";
const homeMuted = "#64748B";
const homeSurface = "#FFFFFF";
const homeTeal = "#14B8A6";
const homeSuccess = "#10ABA3";
const homeProcessing = "#1D81FD";
const homeError = "#FF3340";
const homeCardBorder = "rgba(118,118,128,0.12)";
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
    quickActionIconSize: Math.round(30 * scale),
    actionLabelSize: Math.round(13 * scale),
    sectionCardMinHeight: Math.round(112 * scale),
    rowTitleSize: Math.round(14 * scale),
    rowBodySize: Math.round(12 * scale),
    rowAmountSize: Math.round(14 * scale),
    statusSize: Math.round(12 * scale),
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
        fontWeight: "800",
        letterSpacing: -0.1,
      }}
    >
      {children}
    </Text>
  );
}

function FigmaSparkline({
  muted = false,
  compact = false,
  metrics,
}: {
  muted?: boolean;
  compact?: boolean;
  metrics: HomeMetrics;
}) {
  const color = muted ? "rgba(100,116,139,0.20)" : homeTeal;
  const width = Math.round((compact ? 104 : 124) * metrics.scale);
  const height = Math.round(60 * metrics.scale);

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        width,
        height,
        position: "relative",
      }}
    >
      {[
        { left: 0, top: 42, width: 18, rotate: "-36deg" },
        { left: 16, top: 32, width: 16, rotate: "22deg" },
        { left: 29, top: 34, width: 20, rotate: "-44deg" },
        { left: 44, top: 25, width: 20, rotate: "42deg" },
        { left: 60, top: 25, width: 24, rotate: "-50deg" },
        { left: 77, top: 20, width: 20, rotate: "38deg" },
        { left: 93, top: 14, width: 28, rotate: "-42deg" },
      ].map((segment, index) => {
        const left = Math.round(segment.left * metrics.scale);
        const top = Math.round(segment.top * metrics.scale);
        const segmentWidth = Math.min(
          Math.round(segment.width * metrics.scale),
          Math.max(width - left, 12),
        );

        return (
          <View
            key={`home-figma-sparkline-${index}`}
            style={{
              position: "absolute",
              left,
              top,
              width: segmentWidth,
              height: 2.5,
              borderRadius: 999,
              backgroundColor: color,
              transform: [{ rotate: segment.rotate }],
            }}
          />
        );
      })}
    </View>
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
}: {
  model: HomeScenarioProps["model"];
  state: HomeRenderState;
  metrics: HomeMetrics;
}) {
  const isLoading = state === "loading";

  return (
    <Surface
      variant="elevated"
      padding="none"
      radius="lg"
      border="default"
      style={{
        minHeight: metrics.heroHeight,
        borderRadius: 6,
        backgroundColor: homeSurface,
        borderColor: homeCardBorder,
        overflow: "hidden",
      }}
    >
      <Inline
        align="center"
        justify="space-between"
        gap={metrics.compact ? "sm" : "md"}
        style={{
          minHeight: metrics.heroHeight,
          paddingHorizontal: Math.round(20 * metrics.scale),
          paddingVertical: Math.round(16 * metrics.scale),
        }}
      >
        <Stack gap="sm" style={{ flex: 1, minWidth: 0 }}>
          <Text
            variant="label"
            style={{
              color: "#343434",
              fontSize: metrics.heroLabelSize,
              lineHeight: Math.round(metrics.heroLabelSize * 1.35),
              fontWeight: "500",
            }}
          >
            {model.balance.label}
          </Text>

          {isLoading ? (
            <Stack gap="sm" style={{ paddingTop: 6 }}>
              <SkeletonLine width={metrics.compact ? 118 : 150} height={18} />
              <SkeletonLine width={metrics.compact ? 84 : 108} height={15} />
            </Stack>
          ) : (
            <>
              <Text
                variant="headingMedium"
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.82}
                style={{
                  color: homeInk,
                  fontSize: metrics.heroAmountSize,
                  lineHeight: Math.round(metrics.heroAmountSize * 1.18),
                  fontWeight: "650",
                  letterSpacing: -0.5,
                }}
              >
                {model.balance.fiatValue}
              </Text>
              <Text
                variant="label"
                style={{
                  color: homeInk,
                  fontSize: metrics.heroCryptoSize,
                  lineHeight: Math.round(metrics.heroCryptoSize * 1.35),
                  fontWeight: "500",
                }}
              >
                {model.balance.cryptoValue}
              </Text>
            </>
          )}
        </Stack>

        <Inline align="center" gap="xs" style={{ flexShrink: 0 }}>
          <FigmaSparkline muted={isLoading} compact={metrics.compact} metrics={metrics} />
          {isLoading ? (
            <ActivityIndicator size="small" />
          ) : (
            <ChevronRight size={Math.round(26 * metrics.scale)} strokeWidth={2.1} color={homeInk} />
          )}
        </Inline>
      </Inline>
    </Surface>
  );
}

function quickActionIcon(action: HomeQuickAction, loading: boolean, metrics: HomeMetrics) {
  const iconProps = {
    size: metrics.quickActionIconSize,
    strokeWidth: 2.25,
    color: loading ? homeMuted : visualTokens.finance.xrpPositive,
  };

  if (loading) return <ActivityIndicator size="small" />;
  if (action.key === "addCard") return <Plus {...iconProps} />;
  if (action.key === "withdraw") return <ArrowDown {...iconProps} />;

  return <CreditCard {...iconProps} />;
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
        borderRadius: 6,
        borderColor: homeCardBorder,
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
          gap: Math.round(8 * metrics.scale),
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
            fontWeight: "800",
            letterSpacing: -0.15,
          }}
        >
          {action.label}
        </Text>
      </Pressable>
    </Surface>
  );
}

function VisaLogoMark({ metrics }: { metrics: HomeMetrics }) {
  const size = Math.round(48 * metrics.scale);

  return (
    <Surface
      variant="secondary"
      padding="none"
      radius="md"
      style={{
        width: size,
        height: size,
        borderRadius: 6,
        backgroundColor: "#1E2A8A",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        variant="label"
        style={{
          color: "#FFFFFF",
          fontSize: Math.round(11 * metrics.scale),
          lineHeight: Math.round(13 * metrics.scale),
          fontWeight: "800",
          letterSpacing: 0.2,
        }}
      >
        VISA
      </Text>
    </Surface>
  );
}

function AmazonLogoMark({ metrics }: { metrics: HomeMetrics }) {
  return (
    <Surface
      variant="secondary"
      padding="none"
      radius="md"
      style={{
        width: Math.round(60 * metrics.scale),
        height: Math.round(33 * metrics.scale),
        borderRadius: 6,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        variant="label"
        style={{
          color: homeInk,
          fontSize: Math.round(12 * metrics.scale),
          lineHeight: Math.round(14 * metrics.scale),
          fontWeight: "800",
          letterSpacing: -0.6,
        }}
      >
        amazon
      </Text>
    </Surface>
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
  const iconSize = Math.round(60 * metrics.scale);

  return (
    <Inline align="center" gap="lg" style={{ justifyContent: "center" }}>
      <Surface
        variant="secondary"
        padding="none"
        radius="round"
        border="default"
        style={{
          width: iconSize,
          height: iconSize,
          borderRadius: iconSize / 2,
          borderStyle: "dashed",
          borderColor: "rgba(100,116,139,0.48)",
          backgroundColor: homeSurface,
        }}
      />

      <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
        <Text
          variant="label"
          style={{
            color: homeInk,
            fontSize: metrics.rowTitleSize,
            lineHeight: Math.round(metrics.rowTitleSize * 1.32),
            fontWeight: "700",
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
            fontWeight: "500",
          }}
        >
          {body}
        </Text>
      </Stack>
    </Inline>
  );
}

function SectionCard({ children, metrics }: { children: ReactNode; metrics: HomeMetrics }) {
  return (
    <Surface
      variant="elevated"
      padding="md"
      radius="lg"
      border="default"
      style={{
        borderRadius: 6,
        borderColor: homeCardBorder,
        backgroundColor: homeSurface,
        minHeight: metrics.sectionCardMinHeight,
      }}
    >
      {children}
    </Surface>
  );
}

function LatestConversionCard({
  model,
  metrics,
}: {
  model: NonNullable<HomeScenarioProps["model"]["recentConversion"]>;
  metrics: HomeMetrics;
}) {
  const amount = model.amountLabel?.includes("→")
    ? model.amountLabel
    : `${model.amountLabel ?? "$75.00"} → 102.4 XRP`;

  return (
    <SectionCard metrics={metrics}>
      <Inline align="flex-start" justify="space-between" gap="lg">
        <Inline align="flex-start" gap="md" style={{ flex: 1, minWidth: 0 }}>
          <VisaLogoMark metrics={metrics} />

          <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
            <Inline align="center" justify="space-between" gap="sm">
              <Text
                variant="label"
                numberOfLines={1}
                style={{
                  color: homeInk,
                  fontSize: metrics.rowTitleSize,
                  lineHeight: Math.round(metrics.rowTitleSize * 1.25),
                  fontWeight: "650",
                }}
              >
                {model.title}
              </Text>

              <Text
                variant="label"
                style={{
                  color: homeSuccess,
                  fontSize: metrics.statusSize,
                  lineHeight: Math.round(metrics.statusSize * 1.3),
                  fontWeight: "600",
                }}
              >
                {model.statusLabel}
              </Text>
            </Inline>

            <Inline align="center" gap="xs">
              <CreditCard size={Math.round(14 * metrics.scale)} strokeWidth={2} color="#777777" />
              <Text
                variant="label"
                style={{
                  color: "#777777",
                  fontSize: metrics.rowBodySize,
                  lineHeight: Math.round(metrics.rowBodySize * 1.35),
                  fontWeight: "500",
                }}
              >
                •••• 1234
              </Text>
            </Inline>

            <Text
              variant="label"
              style={{
                color: homeInk,
                fontSize: metrics.rowAmountSize,
                lineHeight: Math.round(metrics.rowAmountSize * 1.35),
                fontWeight: "650",
              }}
            >
              {amount}
            </Text>

            <Text
              variant="label"
              style={{
                color: "#777777",
                fontSize: metrics.rowBodySize,
                lineHeight: Math.round(metrics.rowBodySize * 1.35),
                fontWeight: "500",
              }}
            >
              {model.timestampLabel ?? "Today, 9:41 AM"}
            </Text>
          </Stack>
        </Inline>
      </Inline>
    </SectionCard>
  );
}

function InProgressConversionCard({
  model,
  metrics,
}: {
  model: NonNullable<HomeScenarioProps["model"]["inProgressConversion"]>;
  metrics: HomeMetrics;
}) {
  return (
    <SectionCard metrics={metrics}>
      <Inline
        align="center"
        justify="space-between"
        gap="lg"
        style={{ minHeight: Math.round(72 * metrics.scale) }}
      >
        <Inline align="center" gap="lg" style={{ flex: 1, minWidth: 0 }}>
          <AmazonLogoMark metrics={metrics} />

          <Stack gap="sm" style={{ flex: 1, minWidth: 0 }}>
            <Text
              variant="label"
              numberOfLines={1}
              style={{
                color: homeInk,
                fontSize: metrics.rowTitleSize,
                lineHeight: Math.round(metrics.rowTitleSize * 1.25),
                fontWeight: "650",
              }}
            >
              {model.title}
            </Text>
            <Text
              variant="label"
              style={{
                color: homeInk,
                fontSize: metrics.rowBodySize,
                lineHeight: Math.round(metrics.rowBodySize * 1.35),
                fontWeight: "500",
              }}
            >
              {model.subtitle ?? "••••5678"}
            </Text>
          </Stack>
        </Inline>

        <Stack gap="sm" style={{ alignItems: "flex-end" }}>
          <Text
            variant="label"
            style={{
              color: homeProcessing,
              fontSize: metrics.statusSize,
              lineHeight: Math.round(metrics.statusSize * 1.3),
              fontWeight: "600",
            }}
          >
            {model.statusLabel}
          </Text>
          <Text
            variant="label"
            style={{
              color: homeProcessing,
              fontSize: metrics.statusSize,
              lineHeight: Math.round(metrics.statusSize * 1.3),
              fontWeight: "600",
            }}
          >
            {model.timestampLabel ?? "ETA: 3m 12s"}
          </Text>
        </Stack>
      </Inline>
    </SectionCard>
  );
}

function LoadingSectionCard({
  type,
  metrics,
}: {
  type: "latest" | "progress";
  metrics: HomeMetrics;
}) {
  return (
    <SectionCard metrics={metrics}>
      <Inline align="center" gap="lg" style={{ minHeight: Math.round(72 * metrics.scale) }}>
        <View
          style={{
            width: Math.round(48 * metrics.scale),
            height: Math.round(48 * metrics.scale),
            borderRadius: 8,
            backgroundColor: homeSkeletonLight,
          }}
        />

        <Stack gap="md" style={{ flex: 1 }}>
          <Inline justify="space-between" align="center">
            <SkeletonLine width="46%" height={12} />
            <SkeletonLine width="20%" height={12} />
          </Inline>
          <SkeletonLine width="36%" height={12} />
          {type === "latest" ? <SkeletonLine width="72%" height={12} /> : null}
          {type === "latest" ? <SkeletonLine width="62%" height={12} /> : null}
        </Stack>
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
        width: 110,
        minHeight: 52,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: visualTokens.finance.xrpPositive,
        opacity: pressed ? 0.78 : 1,
      })}
    >
      <Text
        variant="label"
        style={{
          color: "#FFFFFF",
          fontSize: 18,
          lineHeight: 22,
          fontWeight: "800",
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
  return (
    <SectionCard metrics={metrics}>
      <Inline align="flex-start" gap="lg">
        <AlertCircle size={60} strokeWidth={1.8} color={homeError} style={{ flexShrink: 0 }} />

        <Stack gap="md" style={{ flex: 1, minWidth: 0, alignItems: "flex-start" }}>
          <Stack gap="xs">
            <Text
              variant="label"
              style={{
                color: homeInk,
                fontSize: metrics.rowTitleSize,
                lineHeight: Math.round(metrics.rowTitleSize * 1.3),
                fontWeight: "700",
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
                fontWeight: "500",
              }}
            >
              Something went wrong.
            </Text>
          </Stack>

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
}: {
  state: HomeRenderState;
  model: HomeScenarioProps["model"];
  metrics: HomeMetrics;
  onRefresh: () => void;
}) {
  return (
    <Stack gap="sm">
      <SectionLabel metrics={metrics}>Latest Conversion</SectionLabel>

      {state === "error" ? (
        <ErrorSectionCard
          title="Unable to load conversions"
          metrics={metrics}
          onRetry={onRefresh}
        />
      ) : state === "loading" ? (
        <LoadingSectionCard type="latest" metrics={metrics} />
      ) : model.recentConversion ? (
        <LatestConversionCard model={model.recentConversion} metrics={metrics} />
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
}: {
  state: HomeRenderState;
  model: HomeScenarioProps["model"];
  metrics: HomeMetrics;
  onRefresh: () => void;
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
        <LoadingSectionCard type="progress" metrics={metrics} />
      ) : model.inProgressConversion ? (
        <InProgressConversionCard model={model.inProgressConversion} metrics={metrics} />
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

export function HomeScenario({ model, onQuickAction, onRefresh }: HomeScenarioProps) {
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
      <HomeHeroBalanceCard model={model} state={state} metrics={metrics} />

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
      />
      <ConversionInProgressSection
        state={state}
        model={model}
        metrics={metrics}
        onRefresh={onRefresh}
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
