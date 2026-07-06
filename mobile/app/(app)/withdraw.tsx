import { useMemo, useState } from "react";
import { Alert } from "react-native";
import { useRouter } from "expo-router";

import { getWalletBalance } from "@/src/api";
import { ScrollableScreen } from "@/src/layout";
import type { BalanceResponse } from "@/src/lib/contracts";
import { WithdrawScenario } from "@/src/scenarios";
import { createWithdrawModel, type WithdrawShortcutKey } from "@/src/screens/withdraw";
import { useAuth } from "@/src/state/auth";

function amountForShortcut(shortcut: WithdrawShortcutKey, availableUsd = 382.44) {
  if (shortcut === "25") return (availableUsd * 0.25).toFixed(2);
  if (shortcut === "50") return (availableUsd * 0.5).toFixed(2);
  if (shortcut === "75") return (availableUsd * 0.75).toFixed(2);

  return availableUsd.toFixed(2);
}

export default function WithdrawScreen() {
  const router = useRouter();
  const { token } = useAuth();

  const [balance, setBalance] = useState<BalanceResponse | null>(null);
  const [amountUsd, setAmountUsd] = useState("50.00");
  const [selectedShortcut, setSelectedShortcut] = useState<WithdrawShortcutKey | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadBalance() {
    if (!token || balance) return;

    try {
      const response = await getWalletBalance({ token });
      setBalance(response);
    } catch {
      setBalance(null);
    }
  }

  void loadBalance();

  const model = useMemo(
    () =>
      createWithdrawModel({
        balance,
        amountUsd,
        selectedShortcut,
        loading,
        error: null,
      }),
    [amountUsd, balance, loading, selectedShortcut],
  );

  function onSelectShortcut(shortcut: WithdrawShortcutKey) {
    setSelectedShortcut(shortcut);
    setAmountUsd(amountForShortcut(shortcut));
  }

  function onReview() {
    setLoading(true);

    Alert.alert(
      "Withdrawal review coming soon",
      "This will connect to the payout review flow in a later PR.",
      [
        {
          text: "OK",
          onPress: () => setLoading(false),
        },
      ],
    );
  }

  return (
    <ScrollableScreen>
      <WithdrawScenario
        model={model}
        onChangeAmount={(value) => {
          setSelectedShortcut(null);
          setAmountUsd(value);
        }}
        onSelectShortcut={onSelectShortcut}
        onReview={onReview}
        onBack={() => router.back()}
      />
    </ScrollableScreen>
  );
}
