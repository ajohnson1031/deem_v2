import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";

import { getBankAccounts, getWalletBalance } from "@/src/api";
import { Text } from "@/src/design";
import { ScrollableScreen } from "@/src/layout";
import type { BalanceResponse, BankAccountDto } from "@/src/lib/contracts";
import { APP_ROUTES, getBankAccountRoute } from "@/src/navigation";
import { WalletScenario } from "@/src/scenarios";
import { createWalletModel, type WalletActionKey } from "@/src/screens/wallet";
import { useAuth } from "@/src/state/auth";

export default function WalletScreen() {
  const router = useRouter();
  const { token } = useAuth();

  const [balance, setBalance] = useState<BalanceResponse | null>(null);
  const [bankAccounts, setBankAccounts] = useState<BankAccountDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadWallet = useCallback(async () => {
    if (!token) return;

    const [response, bankResponse] = await Promise.all([
      getWalletBalance({ token }),
      // Linked accounts are required to enable Withdraw, but shouldn't block the
      // wallet balance from loading if this call has a transient failure.
      getBankAccounts({ token }).catch(() => null),
    ]);

    setBalance(response);
    setBankAccounts(
      bankResponse == null
        ? []
        : Array.isArray(bankResponse)
          ? bankResponse
          : (bankResponse.accounts ?? []),
    );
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

  // Re-sync whenever this screen regains focus (e.g. returning from Link
  // Account, Withdraw, or an account detail screen after an unlink) — the
  // initial-mount effect above only runs once, so without this, actions
  // taken on other screens wouldn't be reflected here until a manual pull-
  // to-refresh.
  useFocusEffect(
    useCallback(() => {
      loadWallet().catch(() => undefined);
    }, [loadWallet]),
  );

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

    if (action === "linkAccount") {
      router.push(APP_ROUTES.linkAccount);
      return;
    }

    if (action === "withdraw") {
      router.push(APP_ROUTES.withdraw);
      return;
    }
  }

  const model = useMemo(
    () =>
      createWalletModel({
        balance,
        bankAccounts,
        loading,
        refreshing,
        error: loadError,
      }),
    [balance, bankAccounts, loadError, loading, refreshing],
  );

  return (
    <ScrollableScreen stickyHeader={<Text variant="headingMedium">{model.title}</Text>}>
      <WalletScenario
        model={model}
        onAction={onAction}
        onAddCard={() => router.push(APP_ROUTES.addCard)}
        onSelectAccount={(accountId) => router.push(getBankAccountRoute(accountId))}
      />
    </ScrollableScreen>
  );
}
