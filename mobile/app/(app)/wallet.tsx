import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, Pressable } from "react-native";

import { getWalletBalance } from "@/src/api";
import { Inline, Text } from "@/src/design";
import { ScrollableScreen } from "@/src/layout";
import type { BalanceResponse } from "@/src/lib/contracts";
import { APP_ROUTES } from "@/src/navigation";
import { WalletScenario } from "@/src/scenarios";
import { createWalletModel, type WalletActionKey } from "@/src/screens/wallet";
import { useAuth } from "@/src/state/auth";

export default function WalletScreen() {
  const router = useRouter();
  const { token } = useAuth();

  const [balance, setBalance] = useState<BalanceResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadWallet = useCallback(async () => {
    if (!token) return;

    const response = await getWalletBalance({ token });

    setBalance(response);
    setLoadError(null);
  }, [token]);

  useEffect(() => {
    let mounted = true;

    async function run() {
      if (!token) return;

      setLoading(true);

      try {
        await loadWallet();
      } catch (e: any) {
        if (!mounted) return;
        setBalance(null);
        setLoadError(e?.message ?? "Unable to load wallet balance.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    run();

    return () => {
      mounted = false;
    };
  }, [loadWallet, token]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await loadWallet();
    } catch (e: any) {
      setLoadError(e?.message ?? "Unable to refresh wallet balance.");
    } finally {
      setRefreshing(false);
    }
  }, [loadWallet]);

  async function onAction(action: WalletActionKey) {
    if (action === "refresh") {
      await onRefresh();
      return;
    }

    if (action === "activity") {
      router.push(APP_ROUTES.activity);
      return;
    }

    if (action === "deposit") {
      router.push(APP_ROUTES.addCard);
      return;
    }

    if (action === "withdraw") {
      router.push(APP_ROUTES.withdraw);
      return;
    }

    Alert.alert("Send coming soon", "The send flow will be connected in a later PR.");
  }

  const model = useMemo(
    () =>
      createWalletModel({
        balance,
        loading,
        refreshing,
        error: loadError,
      }),
    [balance, loadError, loading, refreshing],
  );

  return (
    <ScrollableScreen
      stickyHeader={
        <Inline align="center" justify="space-between" gap="md">
          <Text variant="headingMedium">{model.title}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={model.visibilityLabel}
            onPress={() => onAction("refresh")}
          >
            <Text variant="label">◎</Text>
          </Pressable>
        </Inline>
      }
    >
      <WalletScenario
        model={model}
        onAction={onAction}
        onAddCard={() => router.push(APP_ROUTES.addCard)}
      />
    </ScrollableScreen>
  );
}
