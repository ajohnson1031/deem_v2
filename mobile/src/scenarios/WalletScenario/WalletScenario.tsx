import { ActivityIndicator, Pressable } from "react-native";

import { Badge, Button, EmptyState, Inline, Stack, Surface, Text } from "@/src/design";

import type { WalletAction, WalletBalanceRow, WalletLinkedAccount } from "@/src/screens/wallet";
import type { WalletScenarioProps } from "./WalletScenario.types";

const heroBackground = "#0B1331";
const heroBorder = "rgba(224, 242, 254, 0.16)";

function actionGlyph(action: WalletAction) {
  if (action.key === "deposit") return "□";
  if (action.key === "withdraw") return "⇣";
  if (action.key === "send") return "↗";

  return "•";
}

function VisibilityButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        opacity: pressed ? 0.72 : 1,
      })}
    >
      <Text variant="label">◎</Text>
    </Pressable>
  );
}

function WalletActionCard({ action, onPress }: { action: WalletAction; onPress: () => void }) {
  return (
    <Surface
      variant={action.emphasized ? "elevated" : "secondary"}
      padding="md"
      radius="lg"
      border="default"
      style={{
        flexGrow: 1,
        flexBasis: "28%",
        opacity: action.disabled ? 0.58 : 1,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={action.label}
        accessibilityHint={action.description}
        accessibilityState={{ disabled: Boolean(action.disabled) }}
        disabled={action.disabled}
        onPress={action.disabled ? undefined : onPress}
      >
        <Stack gap="xs" style={{ minHeight: 78, alignItems: "center", justifyContent: "center" }}>
          <Text variant="title" align="center">
            {actionGlyph(action)}
          </Text>

          <Text variant="label" align="center">
            {action.label}
          </Text>

          <Text variant="bodySmall" color="secondary" align="center">
            {action.description}
          </Text>
        </Stack>
      </Pressable>
    </Surface>
  );
}

function LinkedAccountRow({ account }: { account: WalletLinkedAccount }) {
  return (
    <Inline align="center" justify="space-between" gap="md">
      <Inline align="center" gap="md" style={{ flex: 1 }}>
        <Surface variant="elevated" padding="sm" radius="lg" border="default">
          <Text variant="label">{account.name.slice(0, 1)}</Text>
        </Surface>

        <Stack gap="xs" style={{ flex: 1 }}>
          <Inline align="center" gap="sm" wrap>
            <Text variant="label">{account.name}</Text>
            <Badge tone={account.primary ? "success" : "neutral"}>{account.statusLabel}</Badge>
          </Inline>

          <Text variant="bodySmall" color="secondary">
            {account.masked}
          </Text>

          <Text variant="bodySmall" color="secondary">
            {account.actionLabel}
          </Text>
        </Stack>
      </Inline>

      <Text variant="label" color="secondary" align="right">
        ›
      </Text>
    </Inline>
  );
}

function XrpBalanceRow({ row }: { row: WalletBalanceRow }) {
  return (
    <Inline align="flex-start" justify="space-between" gap="md">
      <Stack gap="xs" style={{ flex: 1 }}>
        <Text color="secondary">{row.label}</Text>
        <Text variant="bodySmall" color="secondary">
          {row.helper}
        </Text>
      </Stack>

      <Text variant="label" align="right" style={{ flex: 1 }}>
        {row.value}
      </Text>
    </Inline>
  );
}

export function WalletScenario({ model, onAction, onAddCard }: WalletScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Inline align="center" justify="space-between" gap="md">
        <Text variant="headingMedium">{model.title}</Text>
        <VisibilityButton label={model.visibilityLabel} onPress={() => onAction("refresh")} />
      </Inline>

      {model.state.error ? (
        <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
          <Text variant="title">{model.recovery.errorTitle}</Text>
          <Text color="secondary">{model.recovery.errorDescription}</Text>
          <Text variant="bodySmall" color="secondary">
            {model.state.error}
          </Text>
          <Button onPress={() => onAction("refresh")}>{model.recovery.retryLabel}</Button>
        </Surface>
      ) : null}

      {model.state.loading ? (
        <Surface variant="secondary" padding="xl" radius="xl" border="default" gap="md">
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
          <Surface
            variant="elevated"
            padding="lg"
            radius="xl"
            border="default"
            gap="md"
            style={{
              backgroundColor: heroBackground,
              borderColor: heroBorder,
            }}
          >
            <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
              {model.hero.label}
            </Text>

            <Inline align="flex-end" justify="space-between" gap="md">
              <Stack gap="xs" style={{ flex: 1 }}>
                <Text variant="headingMedium" style={{ color: "#FFFFFF" }}>
                  {model.hero.cryptoValue}
                </Text>
                <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
                  {model.hero.fiatValue}
                </Text>
                <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
                  {model.hero.trendLabel}
                </Text>
              </Stack>

              <Text variant="bodySmall" align="right" style={{ color: "#14B8A6" }}>
                ⌁⌁⌁
              </Text>
            </Inline>
          </Surface>

          <Inline gap="md" wrap>
            {model.actions.map((action) => (
              <WalletActionCard
                key={action.key}
                action={action}
                onPress={() => onAction(action.key)}
              />
            ))}
          </Inline>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Stack gap="xs">
              <Text variant="title">{model.linkedAccountsTitle}</Text>
              <Text variant="bodySmall" color="secondary">
                {model.linkedAccountsDescription}
              </Text>
            </Stack>

            <Stack gap="md">
              {model.linkedAccounts.map((account) => (
                <LinkedAccountRow key={account.id} account={account} />
              ))}
            </Stack>
          </Surface>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Stack gap="xs">
              <Text variant="title">{model.xrpTitle}</Text>
              <Text variant="bodySmall" color="secondary">
                {model.xrpDescription}
              </Text>
            </Stack>

            <Stack gap="md">
              {model.xrpRows.map((row) => (
                <XrpBalanceRow key={row.label} row={row} />
              ))}
            </Stack>
          </Surface>
        </>
      ) : (
        <EmptyState
          title={model.empty.title}
          description={model.empty.description}
          action={<Button onPress={onAddCard}>Add Card</Button>}
        />
      )}
    </Stack>
  );
}
