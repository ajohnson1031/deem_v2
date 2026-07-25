import type { ReactNode } from "react";
import { ActivityIndicator, Pressable, View, useWindowDimensions } from "react-native";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";
import {
  AlertTriangle,
  BanknoteArrowDown,
  ChevronRight,
  Link2,
  Lock,
  WalletCards,
} from "lucide-react-native";

import { Button, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";

import type {
  WalletAction,
  WalletBalanceRow,
  WalletLinkedAccount,
  WalletModel,
} from "@/src/screens/wallet";
import type { WalletScenarioProps } from "./WalletScenario.types";

const figmaSsotNode = "127:252";
const figmaSsotName = "Wallet — Editable Light Mode Screen Set";

const ink = "#0F172A";
const muted = "#94A3B8";
const secondary = "#64748B";
const border = "#E3E6EB";
const surface = "#FFFFFF";
const cardSurface = "#F6F7FA";
const teal = "#14B8A6";
const tealDark = "#0F766E"; // ~4.9:1 contrast on tealLight — teal itself is only ~2.2:1
const tealLight = "#D9F8F5";
const green = "#22C55E";
const warning = "#F59E0B";
const error = "#EF4444";
const blue = "#1683F6";

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function useWalletMetrics() {
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(Math.max(width - 32, 0), 404);

  return {
    contentWidth,
    heroHeight: Math.round(140 * clamp(contentWidth / 384, 0.92, 1.06)),
  };
}

function SectionLabel({ children }: { children: string }) {
  return (
    <Text
      variant="label"
      style={{
        color: ink,
        fontSize: 14,
        lineHeight: 20,
        paddingTop: 2,
        fontWeight: "900",
        letterSpacing: -0.1,
      }}
    >
      {children}
    </Text>
  );
}

const SPARK_WIDTH = 134;
const SPARK_HEIGHT = 70;

type SparkPoint = { x: number; y: number };
type SparkTone = "up" | "down" | "flat";

function smoothLinePath(points: SparkPoint[]) {
  if (points.length === 0) return "";

  let d = `M${points[0].x},${points[0].y}`;

  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];
    const midX = (current.x + next.x) / 2;

    d += ` C${midX},${current.y} ${midX},${next.y} ${next.x},${next.y}`;
  }

  return d;
}

const SPARK_POINTS: Record<SparkTone, SparkPoint[]> = {
  up: [
    { x: 0, y: 56 },
    { x: 22, y: 50 },
    { x: 44, y: 44 },
    { x: 66, y: 35 },
    { x: 88, y: 26 },
    { x: 110, y: 18 },
    { x: 134, y: 10 },
  ],
  down: [
    { x: 0, y: 22 },
    { x: 22, y: 28 },
    { x: 44, y: 24 },
    { x: 66, y: 34 },
    { x: 88, y: 40 },
    { x: 110, y: 36 },
    { x: 134, y: 46 },
  ],
  flat: [
    { x: 0, y: 40 },
    { x: 44, y: 40 },
    { x: 88, y: 40 },
    { x: 134, y: 40 },
  ],
};

function Sparkline({ tone = "up" }: { tone?: SparkTone }) {
  const points = SPARK_POINTS[tone];
  const color = tone === "down" ? error : tone === "flat" ? muted : teal;
  const linePath = smoothLinePath(points);
  const areaPath = `${linePath} L${SPARK_WIDTH},${SPARK_HEIGHT} L0,${SPARK_HEIGHT} Z`;
  const gradientId = `wallet-sparkline-${tone}`;

  return (
    <Svg width={SPARK_WIDTH} height={SPARK_HEIGHT} viewBox={`0 0 ${SPARK_WIDTH} ${SPARK_HEIGHT}`}>
      <Defs>
        <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity={0.22} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Path d={areaPath} fill={`url(#${gradientId})`} stroke="none" />
      <Path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function WalletHero({ model }: { model: WalletModel }) {
  return (
    <Surface
      variant="elevated"
      padding="md"
      radius="lg"
      border="default"
      style={{
        borderRadius: 10,
        borderColor: border,
        backgroundColor: surface,
        minHeight: 140,
        ...visualTokens.cards.subtleShadow,
      }}
    >
      <Inline align="center" justify="space-between" gap="md">
        <Stack gap="sm" style={{ flex: 1 }}>
          <Text variant="bodySmall" style={{ color: secondary, fontSize: 14, fontWeight: "600" }}>
            {model.hero.label}
          </Text>
          <Inline align="baseline" gap="xs">
            <Text
              variant="headingMedium"
              style={{
                color: ink,
                fontSize: 34,
                lineHeight: 40,
                fontWeight: "800",
                letterSpacing: -0.5,
              }}
            >
              {model.hero.cryptoValue.replace(" XRP", "")}
            </Text>
            <Text
              variant="label"
              style={{ color: secondary, fontSize: 13, fontWeight: "700", marginLeft: 2 }}
            >
              XRP
            </Text>
          </Inline>
          <Text variant="bodySmall" style={{ color: secondary, fontSize: 14, fontWeight: "600" }}>
            {model.hero.fiatValue}
          </Text>
        </Stack>
        <Sparkline
          tone={!model.state.hasFundedBalance ? "flat" : model.hero.lowBalance ? "down" : "up"}
        />
      </Inline>
    </Surface>
  );
}

function actionIcon(key: WalletAction["key"], disabled?: boolean) {
  const color = disabled ? muted : key === "linkAccount" ? blue : green;

  if (key === "withdraw") return <BanknoteArrowDown size={25} strokeWidth={2.1} color={color} />;
  if (key === "linkAccount") return <Link2 size={25} strokeWidth={2.1} color={color} />;

  return <WalletCards size={25} strokeWidth={2.1} color={color} />;
}

function WalletActionCard({ action, onPress }: { action: WalletAction; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={action.label}
      accessibilityHint={action.description}
      accessibilityState={{ disabled: Boolean(action.disabled) }}
      disabled={action.disabled}
      onPress={action.disabled ? undefined : onPress}
      style={({ pressed }) => ({
        flex: 1,
        minHeight: 80,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: border,
        backgroundColor: surface,
        opacity: action.disabled ? 0.5 : pressed ? 0.76 : 1,
        alignItems: "center",
        justifyContent: "center",
        ...visualTokens.cards.subtleShadow,
      })}
    >
      <Stack align="center" gap="xs">
        {actionIcon(action.key, action.disabled)}
        <Text
          variant="label"
          align="center"
          style={{
            color: action.disabled ? muted : ink,
            fontSize: 12,
            lineHeight: 15,
            fontWeight: "800",
          }}
        >
          {action.label}
        </Text>
      </Stack>
    </Pressable>
  );
}

function InstitutionIcon({ account }: { account: WalletLinkedAccount }) {
  const background =
    account.institutionKey === "chase"
      ? blue
      : account.institutionKey === "wells"
        ? "#EF1717"
        : account.institutionKey === "boa"
          ? "#E52B36"
          : "#1683F6";

  return (
    <View
      style={{
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: background,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text variant="label" style={{ color: "#FFFFFF", fontSize: 11, fontWeight: "900" }}>
        {account.institutionKey === "chase"
          ? "C"
          : account.institutionKey === "wells"
            ? "WF"
            : account.institutionKey === "boa"
              ? "B"
              : "$"}
      </Text>
    </View>
  );
}

function LinkedAccountRow({
  account,
  onPress,
}: {
  account: WalletLinkedAccount;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${account.name} ${account.masked}`}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
    >
      <Inline
        align="center"
        justify="space-between"
        gap="md"
        style={{
          minHeight: 63,
          paddingHorizontal: 12,
          borderBottomWidth: 1,
          borderBottomColor: "rgba(226,232,240,0.9)",
        }}
      >
        <Inline align="center" gap="md" style={{ flex: 1, minWidth: 0 }}>
          <InstitutionIcon account={account} />
          <Stack gap="none" style={{ flex: 1, minWidth: 0 }}>
            <Inline align="center" justify="space-between" gap="sm">
              <Text variant="label" style={{ color: ink, fontSize: 14, fontWeight: "900" }}>
                {account.name}
              </Text>
              {account.primary ? (
                <View
                  style={{
                    backgroundColor: tealLight,
                    borderRadius: 8,
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                  }}
                >
                  <Text
                    variant="label"
                    style={{ color: tealDark, fontSize: 10, fontWeight: "900" }}
                  >
                    Primary
                  </Text>
                </View>
              ) : null}
            </Inline>
            <Text variant="bodySmall" style={{ color: muted, fontSize: 13, fontWeight: "500" }}>
              {account.masked}
            </Text>
          </Stack>
        </Inline>
        <ChevronRight size={18} strokeWidth={2.1} color={ink} />
      </Inline>
    </Pressable>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return (
    <Surface
      variant="elevated"
      padding="none"
      radius="lg"
      border="default"
      style={{
        borderRadius: 10,
        borderColor: border,
        backgroundColor: surface,
        overflow: "hidden",
        ...visualTokens.cards.subtleShadow,
      }}
    >
      {children}
    </Surface>
  );
}

function EmptyInlineState({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <View
      style={{
        minHeight: 88,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
      }}
    >
      <Inline align="center" gap="md">
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(20,184,166,0.1)",
          }}
        >
          {icon}
        </View>
        <Stack gap="xs" style={{ flex: 1 }}>
          <Text variant="label" style={{ color: ink, fontSize: 14, fontWeight: "900" }}>
            {title}
          </Text>
          <Text variant="bodySmall" style={{ color: secondary, fontSize: 12, fontWeight: "600" }}>
            {description}
          </Text>
        </Stack>
      </Inline>
    </View>
  );
}

function LinkedAccountsSection({
  model,
  onSelectAccount,
}: {
  model: WalletModel;
  onSelectAccount: (accountId: string) => void;
}) {
  return (
    <Stack gap="sm">
      <SectionLabel>{model.linkedAccountsTitle}</SectionLabel>
      <Panel>
        {model.state.hasLinkedAccounts ? (
          <Stack gap="none">
            {model.linkedAccounts.map((account) => (
              <LinkedAccountRow
                key={account.id}
                account={account}
                onPress={() => onSelectAccount(account.id)}
              />
            ))}
          </Stack>
        ) : (
          <EmptyInlineState
            title={model.emptyStates.linkedAccounts.title}
            description={model.emptyStates.linkedAccounts.description}
            icon={<Link2 size={22} strokeWidth={2.1} color={teal} />}
          />
        )}
      </Panel>
    </Stack>
  );
}

function XrpBalanceRow({ row, isLast }: { row: WalletBalanceRow; isLast: boolean }) {
  return (
    <Inline
      align="center"
      justify="space-between"
      gap="md"
      style={{
        minHeight: 56,
        paddingHorizontal: 12,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: "rgba(226,232,240,0.9)",
      }}
    >
      <Text variant="label" style={{ color: secondary, fontSize: 14, fontWeight: "600" }}>
        {row.label}
      </Text>
      <Text
        variant="label"
        align="right"
        style={{
          color: row.tone === "danger" ? error : ink,
          fontSize: 15,
          fontWeight: "900",
        }}
      >
        {row.value}
      </Text>
    </Inline>
  );
}

function XrpSection({ model }: { model: WalletModel }) {
  return (
    <Stack gap="sm">
      <SectionLabel>{model.xrpTitle}</SectionLabel>
      <Panel>
        <Stack gap="none">
          {model.xrpRows.map((row, index) => (
            <XrpBalanceRow key={row.label} row={row} isLast={index === model.xrpRows.length - 1} />
          ))}
        </Stack>
      </Panel>
    </Stack>
  );
}

function LowBalanceAlert({ model }: { model: WalletModel }) {
  if (!model.state.lowBalance) return null;

  return (
    <View
      style={{
        minHeight: 70,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "rgba(245,158,11,0.72)",
        backgroundColor: "rgba(245,158,11,0.1)",
        paddingHorizontal: 16,
        justifyContent: "center",
      }}
    >
      <Inline align="center" gap="md">
        <AlertTriangle size={22} strokeWidth={2.1} color={warning} />
        <Stack gap="xs" style={{ flex: 1 }}>
          <Text variant="label" style={{ color: ink, fontSize: 14, fontWeight: "900" }}>
            {model.emptyStates.lowBalance.title}
          </Text>
          <Text variant="bodySmall" style={{ color: ink, fontSize: 12, fontWeight: "600" }}>
            {model.emptyStates.lowBalance.description}
          </Text>
        </Stack>
      </Inline>
    </View>
  );
}

function AccountRequiredAlert({ model }: { model: WalletModel }) {
  if (model.state.hasLinkedAccounts) return null;

  return (
    <View
      style={{
        minHeight: 70,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "rgba(245,158,11,0.72)",
        backgroundColor: "rgba(245,158,11,0.1)",
        paddingHorizontal: 16,
        paddingVertical: 12,
        justifyContent: "center",
      }}
    >
      <Inline align="center" gap="md">
        <Lock size={22} strokeWidth={2.1} color={warning} />
        <Stack gap="xs" style={{ flex: 1 }}>
          <Text variant="label" style={{ color: ink, fontSize: 14, fontWeight: "900" }}>
            {model.accountRequiredAlert.title}
          </Text>
          <Text variant="bodySmall" style={{ color: ink, fontSize: 12, fontWeight: "600" }}>
            {model.accountRequiredAlert.description}
          </Text>
        </Stack>
      </Inline>
    </View>
  );
}

function WalletErrorState({ model, onRetry }: { model: WalletModel; onRetry: () => void }) {
  return (
    <Surface
      variant="secondary"
      padding="lg"
      radius="xl"
      border="default"
      gap="sm"
      style={{ borderRadius: visualTokens.cards.surfaceRadius }}
      testID="wallet-error-exclusive"
    >
      <Text variant="title">{model.recovery.errorTitle}</Text>
      <Text color="secondary">{model.recovery.errorDescription}</Text>
      <Text variant="bodySmall" color="secondary">
        {model.state.error}
      </Text>
      <Button onPress={onRetry}>{model.recovery.retryLabel}</Button>
    </Surface>
  );
}

export function WalletScenario({
  model,
  onAction,
  onAddCard,
  onSelectAccount,
}: WalletScenarioProps) {
  const metrics = useWalletMetrics();

  function handleAction(action: WalletAction) {
    onAction(action.key);
  }

  return (
    <Stack
      gap="md"
      style={{
        flex: 1,
        width: "100%",
        maxWidth: metrics.contentWidth,
        alignSelf: "center",
        backgroundColor: visualTokens.screen.background,
        paddingTop: 0,
      }}
      testID="wallet-figma-127-252"
    >
      {model.state.error ? (
        <WalletErrorState model={model} onRetry={() => onAction("refresh")} />
      ) : model.state.loading ? (
        <Surface
          variant="secondary"
          padding="xl"
          radius="xl"
          border="default"
          gap="md"
          style={{ borderRadius: visualTokens.cards.surfaceRadius }}
        >
          <ActivityIndicator />
          <Stack gap="xs">
            <Text color="secondary" align="center">
              {model.recovery.loadingTitle}
            </Text>
            <Text variant="bodySmall" color="secondary" align="center">
              {model.recovery.loadingDescription}
            </Text>
          </Stack>
        </Surface>
      ) : model.state.showWallet ? (
        <>
          <WalletHero model={model} />
          <AccountRequiredAlert model={model} />
          <LowBalanceAlert model={model} />

          <Inline gap="md">
            {model.actions.map((action) => (
              <WalletActionCard
                key={action.key}
                action={action}
                onPress={() => handleAction(action)}
              />
            ))}
          </Inline>

          <LinkedAccountsSection model={model} onSelectAccount={onSelectAccount} />
          <XrpSection model={model} />
        </>
      ) : (
        <Surface
          variant="secondary"
          padding="lg"
          radius="xl"
          border="default"
          style={{ borderRadius: visualTokens.cards.surfaceRadius }}
        >
          <Stack gap="md" align="center">
            <EmptyInlineState
              title={model.emptyStates.wallet.title}
              description={model.emptyStates.wallet.description}
              icon={<WalletCards size={22} strokeWidth={2.1} color={teal} />}
            />
            <Button onPress={onAddCard}>
              {model.emptyStates.wallet.actionLabel ?? "Add Card"}
            </Button>
          </Stack>
        </Surface>
      )}

      <Text variant="bodySmall" style={{ height: 0, opacity: 0 }}>
        {figmaSsotName} {figmaSsotNode}
      </Text>
    </Stack>
  );
}
