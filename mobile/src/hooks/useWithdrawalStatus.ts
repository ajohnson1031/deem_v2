import { useCallback, useEffect, useRef, useState } from "react";

import { getWithdrawal } from "@/src/api";
import type { WithdrawalResponse } from "@/src/lib/contracts";

type Options = {
  token: string;
  withdrawalId: string;
  intervalMs?: number;
  enabled?: boolean;
};

export function useWithdrawalStatus({
  token,
  withdrawalId,
  intervalMs = 1500,
  enabled = true,
}: Options) {
  const [data, setData] = useState<WithdrawalResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stoppedRef = useRef(false);

  const stop = useCallback(() => {
    stoppedRef.current = true;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  const tick = useCallback(async () => {
    try {
      const res = await getWithdrawal({ token, withdrawalId });

      setData(res);
      setError(null);

      if (res?.withdrawal?.isTerminal) stop();
    } catch (e: any) {
      setError(e?.message ?? "Failed to refresh withdrawal status.");
    } finally {
      setLoading(false);
    }
  }, [stop, token, withdrawalId]);

  useEffect(() => {
    if (!enabled) return;
    if (!withdrawalId || !token) return;

    stoppedRef.current = false;
    setLoading(true);
    setError(null);

    tick();

    timerRef.current = setInterval(() => {
      if (!stoppedRef.current) tick();
    }, intervalMs);

    return () => stop();
  }, [enabled, withdrawalId, intervalMs, stop, tick, token]);

  return { data, loading, error, refresh: tick, stop };
}
