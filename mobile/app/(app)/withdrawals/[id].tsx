import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo } from "react";
import { View } from "react-native";

import { useWithdrawalStatus } from "@/src/hooks/useWithdrawalStatus";
import { ScrollableScreen } from "@/src/layout";
import { APP_ROUTES } from "@/src/navigation";
import { WithdrawalDetailScenario } from "@/src/scenarios";
import { createWithdrawalDetailModel } from "@/src/screens/withdrawalDetail";
import { useAuth } from "@/src/state/auth";

export default function WithdrawalDetailScreen() {
  const router = useRouter();
  const { token } = useAuth();

  const params = useLocalSearchParams<{ id?: string }>();
  const withdrawalId = params.id ?? "";

  const { data, loading, error } = useWithdrawalStatus({
    token: token ?? "",
    withdrawalId,
    enabled: Boolean(token && withdrawalId),
    intervalMs: 1500,
  });

  const model = useMemo(
    () =>
      createWithdrawalDetailModel({
        withdrawal: data?.withdrawal ?? null,
        loading,
        error,
      }),
    [data?.withdrawal, loading, error],
  );

  function onGoToWallet() {
    router.replace(APP_ROUTES.wallet);
  }

  // There's no real retry-a-failed-withdrawal endpoint (unlike conversions,
  // which have an admin requeue route) — the honest action here is to start
  // a fresh withdrawal, not to fake-resume this exact failed one.
  function onTryAgain() {
    router.replace(APP_ROUTES.withdraw);
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollableScreen>
        <WithdrawalDetailScenario
          model={model}
          onGoToWallet={onGoToWallet}
          onTryAgain={onTryAgain}
        />
      </ScrollableScreen>
    </View>
  );
}
