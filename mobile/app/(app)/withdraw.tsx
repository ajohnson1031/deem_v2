import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";

import { getBankAccounts, getKycStatus, getRate, getWalletBalance } from "@/src/api";
import { ScrollableScreen } from "@/src/layout";
import type { BalanceResponse, BankAccountDto } from "@/src/lib/contracts";
import { APP_ROUTES } from "@/src/navigation";
import { WithdrawScenario } from "@/src/scenarios";
import {
  createWithdrawModel,
  resolveWithdrawEntry,
  type WithdrawShortcutKey,
} from "@/src/screens/withdraw";
import { useAuth } from "@/src/state/auth";

function xrpForShortcut(shortcut: WithdrawShortcutKey, xrpAvailable: number) {
  if (shortcut === "25") return (xrpAvailable * 0.25).toFixed(2);
  if (shortcut === "50") return (xrpAvailable * 0.5).toFixed(2);
  if (shortcut === "75") return (xrpAvailable * 0.75).toFixed(2);

  return xrpAvailable.toFixed(2);
}

function normalizeXrpAvailable(balance: BalanceResponse | null) {
  const wallet = balance?.wallet;
  if (!wallet) return 0;
  if (typeof wallet.xrp === "number") return wallet.xrp;
  if (typeof wallet.xrp === "string") {
    const parsed = Number(wallet.xrp);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (typeof wallet.xrpDrops === "number") return wallet.xrpDrops / 1_000_000;
  return 0;
}

export default function WithdrawScreen() {
  const router = useRouter();
  const { token, setKycStatus } = useAuth();

  const [balance, setBalance] = useState<BalanceResponse | null>(null);
  const [bankAccounts, setBankAccounts] = useState<BankAccountDto[]>([]);
  const [rate, setRate] = useState<number | null>(null);
  const [xrpAmount, setXrpAmount] = useState("");
  const [selectedShortcut, setSelectedShortcut] = useState<WithdrawShortcutKey | null>(null);
  const [selectedBankAccountId, setSelectedBankAccountId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkedAccounts, setCheckedAccounts] = useState(false);

  const loadWithdrawData = useCallback(async () => {
    if (!token) return;

    // Checked first, before the bank-link gate below — refetched fresh on
    // every focus rather than trusting a possibly-stale cached kycStatus
    // value (the same lesson learned from this screen's earlier balance bug).
    const kyc = await getKycStatus({ token });
    setKycStatus(kyc.status);

    // Bank-link state isn't known yet at this point, but resolveWithdrawEntry
    // always resolves "verify" first regardless of it — so any placeholder
    // count here is safe; this is just the encoded gate order made explicit.
    if (resolveWithdrawEntry({ kycStatus: kyc.status, bankAccountCount: 0 }) === "verify") {
      router.replace(APP_ROUTES.verifyIdentity);
      return;
    }

    const [balanceRes, bankRes, rateRes] = await Promise.all([
      getWalletBalance({ token }),
      getBankAccounts({ token }),
      getRate({ token }),
    ]);

    const accounts = Array.isArray(bankRes) ? bankRes : (bankRes.accounts ?? []);

    setBalance(balanceRes);
    setBankAccounts(accounts);
    setRate(rateRes.xrpUsdRate);

    // No gate/explanation screen — Withdraw branches straight to Link
    // Account when nothing's linked yet, matching the mock's decision.
    if (
      resolveWithdrawEntry({ kycStatus: kyc.status, bankAccountCount: accounts.length }) === "link"
    ) {
      router.replace({ pathname: APP_ROUTES.linkAccount, params: { returnToWithdraw: "1" } });
      return;
    }

    const xrpAvailable = normalizeXrpAvailable(balanceRes);
    setXrpAmount(xrpAvailable > 0 ? xrpAvailable.toFixed(2) : "");
    setSelectedShortcut(xrpAvailable > 0 ? "max" : null);
  }, [router, token, setKycStatus]);

  useEffect(() => {
    let mounted = true;

    async function run() {
      if (!token) return;

      setLoading(true);

      try {
        await loadWithdrawData();
      } finally {
        if (mounted) {
          setLoading(false);
          setCheckedAccounts(true);
        }
      }
    }

    run();

    return () => {
      mounted = false;
    };
  }, [loadWithdrawData, token]);

  // Silently re-syncs on refocus (e.g. returning from Link Account) so the
  // balance and bank account list are never stale — no loading spinner here,
  // that's only for the very first load.
  useFocusEffect(
    useCallback(() => {
      loadWithdrawData().catch(() => undefined);
    }, [loadWithdrawData]),
  );

  const model = useMemo(
    () =>
      createWithdrawModel({
        balance,
        rate,
        xrpAmount,
        selectedShortcut,
        bankAccounts,
        selectedBankAccountId,
        loading: loading || !checkedAccounts,
        error: null,
      }),
    [
      balance,
      rate,
      xrpAmount,
      selectedShortcut,
      bankAccounts,
      selectedBankAccountId,
      loading,
      checkedAccounts,
    ],
  );

  function onSelectShortcut(shortcut: WithdrawShortcutKey) {
    setSelectedShortcut(shortcut);
    setXrpAmount(xrpForShortcut(shortcut, normalizeXrpAvailable(balance)));
  }

  function onReview() {
    if (!model.actions.canReview || !model.selectedBankAccountId) return;

    router.push({
      pathname: APP_ROUTES.confirmWithdrawal,
      params: {
        xrpAmount: String(model.selectedXrpAmount),
        bankAccountId: model.selectedBankAccountId,
      },
    });
  }

  return (
    <ScrollableScreen>
      <WithdrawScenario
        model={model}
        bankAccounts={bankAccounts}
        onChangeAmount={(value) => {
          setSelectedShortcut(null);
          setXrpAmount(value);
        }}
        onSelectShortcut={onSelectShortcut}
        onSelectBankAccount={setSelectedBankAccountId}
        onReview={onReview}
        onBack={() => router.back()}
      />
    </ScrollableScreen>
  );
}
