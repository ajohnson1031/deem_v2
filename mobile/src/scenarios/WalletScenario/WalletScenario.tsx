import type { ReactNode } from "react";
import { useState } from "react";
import { ActivityIndicator, Pressable, View, useWindowDimensions } from "react-native";
import {
  AlertTriangle,
  ChevronRight,
  Download,
  Link2,
  List,
  Send,
  Upload,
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
        lineHeight: 18,
        fontWeight: "900",
        letterSpacing: -0.1,
      }}
    >
      {children}
    </Text>
  );
}

function Sparkline({ danger = false }: { danger?: boolean }) {
  const bars = danger
    ? [
        { left: 0, top: 24, width: 18 },
        { left: 20, top: 28, width: 18 },
        { left: 40, top: 22, width: 18 },
        { left: 60, top: 30, width: 18 },
        { left: 80, top: 34, width: 18 },
        { left: 100, top: 27, width: 18 },
        { left: 120, top: 32, width: 14 },
      ]
    : [
        { left: 0, top: 56, width: 18 },
        { left: 20, top: 50, width: 18 },
        { left: 40, top: 44, width: 18 },
        { left: 60, top: 35, width: 18 },
        { left: 80, top: 26, width: 18 },
        { left: 100, top: 18, width: 18 },
        { left: 120, top: 10, width: 14 },
      ];

  return (
    <View style={{ width: 134, height: 70 }}>
      {bars.map((bar) => (
        <View
          key={`${bar.left}-${bar.top}`}
          style={{
            position: "absolute",
            left: bar.left,
            top: bar.top,
            width: bar.width,
            height: 3,
            borderRadius: 999,
            backgroundColor: danger ? error : teal,
          }}
        />
      ))}
    </View>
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
                fontSize: 31,
                lineHeight: 36,
                fontWeight: "500",
                letterSpacing: -0.35,
              }}
            >
              {model.hero.cryptoValue.replace(" XRP", "")}
            </Text>
            <Text variant="label" style={{ color: ink, fontSize: 18, fontWeight: "800" }}>
              XRP
            </Text>
          </Inline>
          <Text variant="bodySmall" style={{ color: secondary, fontSize: 14, fontWeight: "600" }}>
            {model.hero.fiatValue}
          </Text>
        </Stack>
        <Sparkline danger={model.hero.lowBalance} />
      </Inline>
    </Surface>
  );
}

function actionIcon(key: WalletAction["key"], disabled?: boolean) {
  const color = disabled ? muted : key === "send" ? teal : green;

  if (key === "deposit") return <Download size={25} strokeWidth={2.1} color={color} />;
  if (key === "withdraw") return <Upload size={25} strokeWidth={2.1} color={color} />;
  if (key === "send") return <Send size={27} strokeWidth={2.1} color={color} />;

  return <WalletCards size={25} strokeWidth={2.1} color={color} />;
}

function WalletActionCard({
  action,
  selected,
  onPress,
}: {
  action: WalletAction;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={action.label}
      accessibilityHint={action.description}
      accessibilityState={{ disabled: Boolean(action.disabled), selected }}
      disabled={action.disabled}
      onPress={action.disabled ? undefined : onPress}
      style={({ pressed }) => ({
        flex: 1,
        minHeight: 80,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: selected ? "rgba(20,184,166,0.58)" : border,
        backgroundColor: selected ? tealLight : surface,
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

function LinkedAccountRow({ account }: { account: WalletLinkedAccount }) {
  return (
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
              <Text variant="label" style={{ color: teal, fontSize: 12, fontWeight: "900" }}>
                Primary
              </Text>
            ) : null}
          </Inline>
          <Text variant="bodySmall" style={{ color: ink, fontSize: 13, fontWeight: "700" }}>
            {account.masked}
          </Text>
        </Stack>
      </Inline>
      <ChevronRight size={18} strokeWidth={2.1} color={ink} />
    </Inline>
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

function LinkedAccountsSection({ model }: { model: WalletModel }) {
  return (
    <Stack gap="sm">
      <SectionLabel>{model.linkedAccountsTitle}</SectionLabel>
      <Panel>
        {model.state.hasLinkedAccounts ? (
          <Stack gap="none">
            {model.linkedAccounts.map((account) => (
              <LinkedAccountRow key={account.id} account={account} />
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
      <Text variant="label" style={{ color: ink, fontSize: 14, fontWeight: "800" }}>
        {row.label}
      </Text>
      <Inline align="center" gap="xs">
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
        <ChevronRight size={18} strokeWidth={2.1} color={ink} />
      </Inline>
    </Inline>
  );
}

function XrpSection({ model }: { model: WalletModel }) {
  return (
    <Stack gap="sm">
      <SectionLabel>{model.xrpTitle}</SectionLabel>
      <Panel>
        {model.state.hasConversions || model.state.lowBalance ? (
          <Stack gap="none">
            {model.xrpRows.map((row, index) => (
              <XrpBalanceRow
                key={row.label}
                row={row}
                isLast={index === model.xrpRows.length - 1}
              />
            ))}
          </Stack>
        ) : (
          <EmptyInlineState
            title={model.emptyStates.conversions.title}
            description={model.emptyStates.conversions.description}
            icon={<List size={22} strokeWidth={2.1} color={teal} />}
          />
        )}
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

function SendPanel({ model }: { model: WalletModel }) {
  const send = model.sendPreview;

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
        ...visualTokens.cards.subtleShadow,
      }}
    >
      <Stack gap="md">
        <Text variant="title" style={{ color: ink, fontSize: 18, fontWeight: "900" }}>
          {send.title}
        </Text>

        <Panel>
          <Inline
            align="center"
            justify="space-between"
            gap="md"
            style={{ minHeight: 48, paddingHorizontal: 12 }}
          >
            <Stack gap="none">
              <Text
                variant="bodySmall"
                style={{ color: secondary, fontSize: 12, fontWeight: "700" }}
              >
                {send.toLabel}
              </Text>
              <Text variant="label" style={{ color: ink, fontSize: 14, fontWeight: "800" }}>
                {send.toValue}
              </Text>
            </Stack>
            <ChevronRight size={18} strokeWidth={2.1} color={ink} />
          </Inline>
        </Panel>

        {[
          [send.amountLabel, send.amountValue, send.amountUsd],
          [send.feeLabel, send.feeValue, send.feeUsd],
          [send.sendLabel, send.sendValue, send.sendUsd],
        ].map(([label, value, usd]) => (
          <Inline key={label} align="center" justify="space-between" gap="md">
            <Stack gap="xs">
              <Text
                variant="bodySmall"
                style={{ color: secondary, fontSize: 12, fontWeight: "700" }}
              >
                {label}
              </Text>
              <Text
                variant="label"
                style={{
                  color: ink,
                  fontSize: label === send.sendLabel ? 18 : 14,
                  fontWeight: "900",
                }}
              >
                {value}
              </Text>
            </Stack>
            <Text
              variant="bodySmall"
              align="right"
              style={{ color: secondary, fontSize: 13, fontWeight: "700" }}
            >
              {usd}
            </Text>
          </Inline>
        ))}

        <Button onPress={() => undefined}>{send.ctaLabel}</Button>
        <Text
          variant="bodySmall"
          align="center"
          style={{ color: secondary, fontSize: 12, fontWeight: "600" }}
        >
          {send.arrivalLabel}
        </Text>
      </Stack>
    </Surface>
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

export function WalletScenario({ model, onAction, onAddCard }: WalletScenarioProps) {
  const metrics = useWalletMetrics();
  const [selectedAction, setSelectedAction] = useState<WalletAction["key"] | null>(null);

  const sendAction = model.actions.find((action) => action.key === "send");
  const showSendPanel = selectedAction === "send" && !sendAction?.disabled;

  function handleAction(action: WalletAction) {
    setSelectedAction(action.key);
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
          <LowBalanceAlert model={model} />

          <Inline gap="md">
            {model.actions.map((action) => (
              <WalletActionCard
                key={action.key}
                action={action}
                selected={selectedAction === action.key}
                onPress={() => handleAction(action)}
              />
            ))}
          </Inline>

          {showSendPanel ? <SendPanel model={model} /> : null}

          <LinkedAccountsSection model={model} />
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
