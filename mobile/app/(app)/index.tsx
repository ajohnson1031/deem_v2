import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, FlatList, RefreshControl, View } from "react-native";

import { getActivity, getBankAccounts, getWalletBalance } from "@/src/api";
import { ActivityCard } from "@/src/features/activity";
import { API_BASE_URL } from "@/src/lib/api";
import type { ActivityItem, BankAccountDto, WalletDto } from "@/src/lib/contracts";
import { APP_ROUTES, getConversionRoute } from "@/src/navigation";
import { HomeScenario } from "@/src/scenarios";
import { createHomeModel, type HomeQuickActionKey } from "@/src/screens/home";
import { useAuth } from "@/src/state/auth";

export default function HomeScreen() {
  const router = useRouter();
  const { token, userId, kycStatus, signOut } = useAuth();

  const [wallet, setWallet] = useState<WalletDto | null>(null);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [banks, setBanks] = useState<BankAccountDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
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
    setRefreshing(true);

    try {
      await loadHome();
    } catch (e: any) {
      setLoadError(e?.message ?? "Unable to refresh.");
    } finally {
      setRefreshing(false);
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
    if (action === "addCard" || action === "scan") {
      router.push(APP_ROUTES.addCard);
      return;
    }

    if (action === "cards") {
      router.push(APP_ROUTES.cards);
      return;
    }

    if (action === "wallet") {
      router.push(APP_ROUTES.wallet);
    }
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
    <View style={{ flex: 1 }}>
      <HomeScenario
        model={model}
        onQuickAction={onQuickAction}
        onRefresh={onRefresh}
        onOpenAdmin={() => router.push(APP_ROUTES.adminConversionSearch)}
        onSignOut={onSignOut}
        activityList={
          <FlatList
            data={activity.slice(0, 3)}
            keyExtractor={(item, index) =>
              String(item.conversionId ?? item.id ?? `${item.status ?? "activity"}-${index}`)
            }
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            renderItem={({ item }) => {
              const targetId = item.conversionId ?? item.id;

              return (
                <ActivityCard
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
            }}
            contentContainerStyle={{
              paddingBottom: 24,
              flexGrow: activity.length === 0 ? 1 : 0,
            }}
          />
        }
      />
    </View>
  );
}
