import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert } from "react-native";

import { getActivity, getBankAccounts, getWalletBalance } from "@/src/api";
import { ActivityCard } from "@/src/features/activity";
import { ScrollableScreen } from "@/src/layout";
import { API_BASE_URL } from "@/src/lib/api";
import type { ActivityItem, BankAccountDto, WalletDto } from "@/src/lib/contracts";
import { APP_ROUTES, getConversionRoute } from "@/src/navigation";
import { HomeScenario } from "@/src/scenarios";
import { Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";
import { createHomeModel, type HomeQuickActionKey } from "@/src/screens/home";
import { useAuth } from "@/src/state/auth";

export default function HomeScreen() {
  const router = useRouter();
  const { token, userId, kycStatus, signOut } = useAuth();

  const [wallet, setWallet] = useState<WalletDto | null>(null);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [banks, setBanks] = useState<BankAccountDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  const loadHome = useCallback(async () => {
    if (!token) return;

    const [balanceRes, activityRes, bankRes] = await Promise.all([
      getWalletBalance({ token }),
      getActivity({ token }),
      getBankAccounts({ token }),
    ]);

    const bankList = Array.isArray(bankRes) ? bankRes : bankRes.accounts;

    setWallet(balanceRes.wallet ?? null);
    setActivity(activityRes.items ?? []);
    setBanks(bankList ?? []);
    setLoadError(null);
  }, [token]);

  useEffect(() => {
    let mounted = true;

    async function run() {
      if (!token) return;

      setLoading(true);

      try {
        await loadHome();
      } catch (e: any) {
        if (!mounted) return;
        setWallet(null);
        setActivity([]);
        setBanks([]);
        setLoadError(e?.message ?? "Unable to load account data.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    run();

    return () => {
      mounted = false;
    };
  }, [loadHome, token]);

  const onRefresh = useCallback(async () => {
    try {
      await loadHome();
    } catch (e: any) {
      setLoadError(e?.message ?? "Unable to refresh.");
    }
  }, [loadHome]);

  async function onSignOut() {
    if (signingOut) return;

    try {
      setSigningOut(true);
      await signOut();
      router.replace(APP_ROUTES.auth);
    } catch (e: any) {
      Alert.alert("Sign out failed", e?.message ?? "Unable to sign out.");
    } finally {
      setSigningOut(false);
    }
  }

  function onQuickAction(action: HomeQuickActionKey) {
    if (action === "addCard" || action === "convert" || action === "scan") {
      router.push(APP_ROUTES.addCard);
      return;
    }

    if (action === "withdraw") {
      router.push(APP_ROUTES.withdraw);
    }
  }

  function onSelectConversion(conversionId: string) {
    router.push(getConversionRoute(conversionId));
  }

  function onLinkBank(conversionId?: string) {
    router.push({
      pathname: "/(app)/bank/link",
      params: conversionId ? { conversionId } : {},
    });
  }

  function onOpenWallet() {
    router.push(APP_ROUTES.wallet);
  }

  const model = useMemo(
    () =>
      createHomeModel({
        wallet,
        activity,
        banks,
        token,
        userId,
        kycStatus,
        apiBaseUrl: API_BASE_URL,
        loadError,
        loading,
        signingOut,
      }),
    [activity, banks, kycStatus, loadError, loading, signingOut, token, userId, wallet],
  );

  return (
    <ScrollableScreen
      stickyHeader={
        <Inline align="center" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="bodySmall" color="secondary">
              {model.greeting.eyebrow}
            </Text>
            <Text variant="headingMedium">{model.greeting.title}</Text>
          </Stack>

          <Surface
            variant="elevated"
            padding="md"
            radius="round"
            border="default"
            style={{
              width: 48,
              height: 48,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 24,
              ...visualTokens.cards.subtleShadow,
            }}
          >
            <Text variant="label" align="center">
              {model.greeting.avatarLabel}
            </Text>
          </Surface>
        </Inline>
      }
    >
      <HomeScenario
        model={model}
        onQuickAction={onQuickAction}
        onRefresh={onRefresh}
        onOpenAdmin={() => router.push(APP_ROUTES.adminConversionSearch)}
        onSignOut={onSignOut}
        onSelectConversion={onSelectConversion}
        onLinkBank={onLinkBank}
        onOpenWallet={onOpenWallet}
        activityList={
          <Stack gap="md">
            {activity.slice(0, 3).map((item, index) => {
              const targetId = item.conversionId ?? item.id;

              return (
                <ActivityCard
                  key={String(
                    item.conversionId ?? item.id ?? `${item.status ?? "activity"}-${index}`,
                  )}
                  item={item}
                  onPress={() => {
                    if (targetId) {
                      router.push(getConversionRoute(String(targetId)));
                      return;
                    }

                    onRefresh();
                  }}
                />
              );
            })}
          </Stack>
        }
      />
    </ScrollableScreen>
  );
}
