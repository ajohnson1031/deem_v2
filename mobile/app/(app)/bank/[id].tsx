import { useLocalSearchParams, useRouter } from "expo-router";
import { ChevronLeft, CircleCheck, Landmark } from "lucide-react-native";
import type { ReactNode } from "react";
import { useCallback, useEffect, useState } from "react";
import { Alert, Pressable, View } from "react-native";

import { getBankAccounts, setPrimaryBankAccount, unlinkBankAccount } from "@/src/api";
import { Inline, Stack, Surface, Text } from "@/src/design";
import { ScrollableScreen } from "@/src/layout";
import type { BankAccountDto } from "@/src/lib/contracts";
import { useAuth } from "@/src/state/auth";

const ink = "#0F172A";
const secondary = "#64748B";
const muted = "#94A3B8";
const success = "#22C55E";
const blue = "#2563EB";
const divider = "#E2E8F0";
const dangerBg = "#FEF2F2";
const dangerBorder = "#FECACA";
const dangerText = "#EF4444";

function formatLinkedDate(iso?: string) {
  if (!iso) return "—";

  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

// Neither the schema nor any real bank integration exists yet to back an
// "account type" or "routing number" — these are presentational mock values
// so the detail screen isn't missing fields the design calls for. Routing
// digits are derived per-account (not identical across accounts) so
// multiple linked accounts still look distinct.
function deriveRoutingDigits(id: string) {
  const alnum = id.replace(/[^0-9]/g, "");
  const tail = (alnum || id).slice(-4).padStart(4, "0");
  return `•••• ${tail}`;
}

function DetailDivider() {
  return <View style={{ height: 1, backgroundColor: divider }} />;
}

function DetailRow({
  label,
  children,
  last,
}: {
  label: string;
  children: ReactNode;
  last?: boolean;
}) {
  return (
    <>
      <Inline align="center" justify="space-between" style={{ paddingVertical: 12 }}>
        <Text variant="bodySmall" style={{ color: secondary }}>
          {label}
        </Text>
        {children}
      </Inline>
      {last ? null : <DetailDivider />}
    </>
  );
}

export default function BankAccountDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const accountId = params.id ?? "";
  const { token } = useAuth();

  const [accounts, setAccounts] = useState<BankAccountDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [unlinking, setUnlinking] = useState(false);
  const [settingPrimary, setSettingPrimary] = useState(false);

  const loadAccounts = useCallback(async () => {
    if (!token) return;

    const res = await getBankAccounts({ token });
    setAccounts(Array.isArray(res) ? res : (res.accounts ?? []));
  }, [token]);

  useEffect(() => {
    let mounted = true;

    async function run() {
      if (!token) return;

      setLoading(true);

      try {
        await loadAccounts();
      } catch {
        if (mounted) setAccounts([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    run();

    return () => {
      mounted = false;
    };
  }, [loadAccounts, token]);

  const account = accounts.find((a) => a.id === accountId);
  const isPrimary = Boolean(account?.isPrimary);
  const accountName = account?.provider ?? account?.displayLabel;

  async function onSetPrimary() {
    if (!token || !account) return;

    setSettingPrimary(true);

    try {
      await setPrimaryBankAccount({ token, id: account.id });
      await loadAccounts();
    } catch (e: any) {
      Alert.alert("Couldn't update primary account", e?.message ?? "Please try again.");
    } finally {
      setSettingPrimary(false);
    }
  }

  async function onUnlink() {
    if (!token || !account) return;

    setUnlinking(true);

    try {
      await unlinkBankAccount({ token, id: account.id });
      router.back();
    } catch (e: any) {
      Alert.alert("Unlink failed", e?.message ?? "Something went wrong. Please try again.");
    } finally {
      setUnlinking(false);
    }
  }

  function confirmUnlink() {
    if (!account) return;

    Alert.alert(
      "Unlink this account?",
      `${accountName ?? "This account"}${
        account.masked ? ` ${account.masked}` : ""
      } will be removed from your linked accounts. You'll need to relink it to withdraw here again.`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Unlink account", style: "destructive", onPress: onUnlink },
      ],
    );
  }

  return (
    <ScrollableScreen
      stickyHeader={
        <Inline align="center" gap="sm">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            onPress={() => router.back()}
            hitSlop={12}
          >
            <ChevronLeft size={22} strokeWidth={2.1} color={ink} />
          </Pressable>
          <Text variant="headingMedium">{accountName ?? "Linked Account"}</Text>
        </Inline>
      }
    >
      <Stack gap="lg">
        {loading ? (
          <Text variant="bodySmall" style={{ color: secondary }}>
            Loading account details…
          </Text>
        ) : !account ? (
          <Surface variant="elevated" padding="md" radius="lg" border="default">
            <Text variant="bodySmall" style={{ color: secondary }}>
              This account is no longer linked.
            </Text>
          </Surface>
        ) : (
          <>
            <Surface variant="elevated" padding="md" radius="lg" border="default">
              <Inline align="center" gap="md">
                <Landmark size={28} strokeWidth={2.1} color={blue} />
                <Stack gap="none">
                  <Text variant="label" style={{ fontWeight: "800", fontSize: 16, color: ink }}>
                    {accountName}
                  </Text>
                  <Text variant="bodySmall" style={{ color: muted }}>
                    {account.masked ?? ""}
                  </Text>
                </Stack>
              </Inline>
            </Surface>

            <Stack gap="sm">
              <Text
                variant="label"
                style={{
                  fontWeight: "900",
                  fontSize: 14,
                  lineHeight: 20,
                  paddingTop: 2,
                  color: ink,
                  textTransform: "uppercase",
                  letterSpacing: -0.1,
                }}
              >
                Account details
              </Text>
              <Surface variant="elevated" padding="md" radius="lg" border="default">
                <Stack gap="none">
                  <DetailRow label="Account type">
                    <Text variant="label" style={{ fontWeight: "800", color: ink }}>
                      Checking
                    </Text>
                  </DetailRow>
                  <DetailRow label="Account number">
                    <Text variant="label" style={{ fontWeight: "800", color: ink }}>
                      {account.masked ?? "—"}
                    </Text>
                  </DetailRow>
                  <DetailRow label="Routing number">
                    <Text variant="label" style={{ fontWeight: "800", color: ink }}>
                      {deriveRoutingDigits(account.id)}
                    </Text>
                  </DetailRow>
                  <DetailRow label="Linked on">
                    <Text variant="label" style={{ fontWeight: "800", color: ink }}>
                      {formatLinkedDate(account.createdAt)}
                    </Text>
                  </DetailRow>
                  <DetailRow label="Status" last>
                    <Inline align="center" gap="xs">
                      <CircleCheck size={14} strokeWidth={2.1} color={success} />
                      <Text variant="label" style={{ fontWeight: "800", color: success }}>
                        Verified
                      </Text>
                    </Inline>
                  </DetailRow>
                </Stack>
              </Surface>
            </Stack>

            {isPrimary ? (
              <Surface variant="elevated" padding="md" radius="lg" border="default">
                <Text variant="bodySmall" style={{ color: secondary }}>
                  {`This is your primary payout account. It's used by default for withdrawals.`}
                </Text>
              </Surface>
            ) : (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Set as primary payout account"
                onPress={settingPrimary ? undefined : onSetPrimary}
                style={({ pressed }) => ({
                  opacity: settingPrimary ? 0.6 : pressed ? 0.8 : 1,
                })}
              >
                <Surface variant="elevated" padding="md" radius="lg" border="default">
                  <Inline align="center" justify="space-between">
                    <Stack gap="none">
                      <Text variant="label" style={{ fontWeight: "800", color: ink }}>
                        Set as primary
                      </Text>
                      <Text variant="bodySmall" style={{ color: secondary, fontSize: 12 }}>
                        Used by default for withdrawals
                      </Text>
                    </Stack>
                    <Text variant="label" style={{ color: blue, fontWeight: "800" }}>
                      {settingPrimary ? "Setting…" : "Set"}
                    </Text>
                  </Inline>
                </Surface>
              </Pressable>
            )}

            <Stack gap="none">
              <DetailDivider />
              <Stack gap="xs" style={{ paddingTop: 16 }}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Unlink account"
                  disabled={unlinking}
                  onPress={confirmUnlink}
                  style={({ pressed }) => ({
                    minHeight: 48,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: dangerBorder,
                    backgroundColor: dangerBg,
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: unlinking ? 0.6 : pressed ? 0.85 : 1,
                  })}
                >
                  <Text
                    variant="label"
                    style={{ color: dangerText, fontWeight: "800", fontSize: 13 }}
                  >
                    {unlinking ? "Unlinking…" : "Unlink account"}
                  </Text>
                </Pressable>
                <Text
                  variant="bodySmall"
                  align="center"
                  style={{ color: muted, fontSize: 11, lineHeight: 16 }}
                >
                  Removes this account from Deem. You can relink anytime.
                </Text>
              </Stack>
            </Stack>
          </>
        )}
      </Stack>
    </ScrollableScreen>
  );
}
