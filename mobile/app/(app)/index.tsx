import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Alert, FlatList, RefreshControl, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { getActivity, getBankAccounts, getWalletBalance } from "@/src/api";
import { PrimaryButton, ScreenHeader, SectionCard } from "@/src/components/ui";
import { ActivityCard, formatXrp } from "@/src/features/activity";
import { API_BASE_URL } from "@/src/lib/api";
import type { ActivityItem, BankAccountDto } from "@/src/lib/contracts";
import { APP_ROUTES, getConversionRoute, getDestinationByKey } from "@/src/navigation";
import { useAuth } from "@/src/state/auth";

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { token, userId, kycStatus, signOut } = useAuth();

  const [balance, setBalance] = useState<any | null>(null);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [banks, setBanks] = useState<BankAccountDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  const adminDestination = getDestinationByKey("admin");

  const loadHome = useCallback(async () => {
    if (!token) return;

    const [balanceRes, activityRes, bankRes] = await Promise.all([
      getWalletBalance({ token }),
      getActivity({ token }),
      getBankAccounts({ token }),
    ]);

    const bankList = Array.isArray(bankRes) ? bankRes : bankRes.accounts;

    setBalance(balanceRes.wallet ?? null);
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
        setBalance(null);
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

  const walletXrp = useMemo(() => formatXrp(balance?.xrp ?? null), [balance?.xrp]);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
      <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}>
        <ScreenHeader title="Deem" subtitle="Convert gift card balances into XRP and cash out." />

        <SectionCard style={{ marginTop: 16 }}>
          <Text style={{ fontWeight: "800", fontSize: 16 }}>Wallet balance</Text>

          {loading ? (
            <View style={{ marginTop: 10, alignItems: "flex-start" }}>
              <ActivityIndicator />
            </View>
          ) : (
            <>
              <Text style={{ marginTop: 10, fontSize: 28, fontWeight: "900" }}>{walletXrp}</Text>

              {typeof balance?.xrpDrops === "number" ? (
                <Text style={{ marginTop: 6, opacity: 0.68 }}>
                  {balance.xrpDrops.toLocaleString()} drops
                </Text>
              ) : null}
            </>
          )}

          <View style={{ flexDirection: "row", gap: 10, marginTop: 16 }}>
            <PrimaryButton
              label="Add Card"
              onPress={() => router.push(APP_ROUTES.addCard)}
              style={{ flex: 1 }}
            />

            <PrimaryButton label="Refresh" onPress={onRefresh} style={{ flex: 1 }} />
          </View>
        </SectionCard>

        {adminDestination ? (
          <SectionCard style={{ marginTop: 16 }}>
            <Text style={{ fontWeight: "800", fontSize: 16 }}>{adminDestination.label}</Text>

            <Text style={{ marginTop: 8, opacity: 0.75, lineHeight: 20 }}>
              {adminDestination.description}
            </Text>

            <PrimaryButton
              label="Open Admin Search"
              onPress={() => router.push(APP_ROUTES.adminConversionSearch)}
              style={{ marginTop: 14 }}
            />
          </SectionCard>
        ) : null}

        <SectionCard style={{ marginTop: 16 }}>
          <Text style={{ fontWeight: "800", fontSize: 16 }}>Dev Status</Text>

          <View style={{ marginTop: 10 }}>
            <Text style={{ opacity: 0.82 }}>API: {API_BASE_URL}</Text>
            <Text style={{ opacity: 0.82, marginTop: 4 }}>
              Authenticated: {token ? "Yes" : "No"}
            </Text>
            <Text style={{ opacity: 0.82, marginTop: 4 }}>User ID: {userId ?? "—"}</Text>
            <Text style={{ opacity: 0.82, marginTop: 4 }}>KYC Status: {kycStatus ?? "—"}</Text>
            <Text style={{ opacity: 0.82, marginTop: 4 }}>Linked Banks: {banks.length}</Text>
            <Text style={{ opacity: 0.82, marginTop: 4 }}>Activity Items: {activity.length}</Text>
          </View>

          <PrimaryButton
            label={signingOut ? "Signing Out..." : "Sign Out"}
            onPress={onSignOut}
            disabled={signingOut}
            style={{ marginTop: 14 }}
          />
        </SectionCard>

        {loadError ? (
          <SectionCard style={{ marginTop: 16 }}>
            <Text style={{ fontWeight: "800" }}>Unable to load some data</Text>
            <Text style={{ marginTop: 6, opacity: 0.75 }}>{loadError}</Text>
          </SectionCard>
        ) : null}

        <View
          style={{
            marginTop: 16,
            marginBottom: 10,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "900" }}>Recent activity</Text>
          <Text style={{ opacity: 0.65 }}>{activity.length}</Text>
        </View>

        {loading ? (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ActivityIndicator />
            <Text style={{ marginTop: 10, opacity: 0.72 }}>Loading activity…</Text>
          </View>
        ) : (
          <FlatList
            data={activity}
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
            ListEmptyComponent={
              <SectionCard style={{ marginTop: 20, alignItems: "center" }}>
                <Text style={{ fontWeight: "800" }}>No activity yet</Text>
                <Text
                  style={{
                    marginTop: 6,
                    opacity: 0.72,
                    textAlign: "center",
                    lineHeight: 20,
                  }}
                >
                  Add a gift card to start your first conversion.
                </Text>

                <PrimaryButton
                  label="Add Card"
                  onPress={() => router.push(APP_ROUTES.addCard)}
                  style={{ marginTop: 14, minWidth: 160 }}
                />
              </SectionCard>
            }
            contentContainerStyle={{
              paddingBottom: insets.bottom + 24,
              flexGrow: activity.length === 0 ? 1 : 0,
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
