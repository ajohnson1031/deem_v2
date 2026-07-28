import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Alert } from "react-native";

import { createWithdrawal, getBankAccounts, getRate } from "@/src/api";
import { ScrollableScreen } from "@/src/layout";
import { getAppErrorCopy } from "@/src/lib/errors";
import type { BankAccountDto } from "@/src/lib/contracts";
import { getWithdrawalRoute } from "@/src/navigation";
import { ConfirmWithdrawalScenario } from "@/src/scenarios";
import { createConfirmWithdrawalModel } from "@/src/screens/confirmWithdrawal";
import { useAuth } from "@/src/state/auth";

export default function ConfirmWithdrawalScreen() {
  const router = useRouter();
  const { token } = useAuth();

  const params = useLocalSearchParams<{
    xrpAmount?: string;
    bankAccountId?: string;
  }>();

  const xrpAmount = Number(params.xrpAmount ?? "0");
  const bankAccountId = params.bankAccountId ?? "";

  const [rate, setRate] = useState<number | null>(null);
  const [bankAccount, setBankAccount] = useState<BankAccountDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function run() {
      if (!token) return;

      const [rateRes, bankRes] = await Promise.all([
        getRate({ token }),
        getBankAccounts({ token }).catch(() => null),
      ]);

      if (!mounted) return;

      setRate(rateRes.xrpUsdRate);

      const accounts =
        bankRes == null ? [] : Array.isArray(bankRes) ? bankRes : (bankRes.accounts ?? []);
      setBankAccount(accounts.find((account) => account.id === bankAccountId) ?? null);
    }

    run();

    return () => {
      mounted = false;
    };
  }, [bankAccountId, token]);

  const model = useMemo(
    () =>
      createConfirmWithdrawalModel({
        xrpAmount,
        rate,
        bankAccount,
        loading,
        error,
      }),
    [xrpAmount, rate, bankAccount, loading, error],
  );

  async function onConfirm() {
    if (!token || xrpAmount <= 0 || !bankAccountId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await createWithdrawal({
        token,
        body: { xrpAmount, bankAccountId },
      });

      router.replace(getWithdrawalRoute(response.withdrawal.id));
    } catch (e: any) {
      const copy = getAppErrorCopy(e, "Withdrawal failed");
      setError(copy.message);
      Alert.alert(copy.title, copy.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollableScreen>
      <ConfirmWithdrawalScenario model={model} onConfirm={onConfirm} onBack={() => router.back()} />
    </ScrollableScreen>
  );
}
