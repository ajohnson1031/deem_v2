import { useCallback, useEffect, useRef, useState } from "react";

import { getKycStatus } from "@/src/api";
import type { KycStatusResponse } from "@/src/lib/contracts";

type Options = {
  token: string;
  intervalMs?: number;
  enabled?: boolean;
};

export function useKycStatus({ token, intervalMs = 1500, enabled = true }: Options) {
  const [data, setData] = useState<KycStatusResponse | null>(null);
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
      const res = await getKycStatus({ token });

      setData(res);
      setError(null);

      if (res?.isTerminal) stop();
    } catch (e: any) {
      setError(e?.message ?? "Failed to refresh verification status.");
    } finally {
      setLoading(false);
    }
  }, [stop, token]);

  useEffect(() => {
    if (!enabled) return;
    if (!token) return;

    stoppedRef.current = false;
    setLoading(true);
    setError(null);

    tick();

    timerRef.current = setInterval(() => {
      if (!stoppedRef.current) tick();
    }, intervalMs);

    return () => stop();
  }, [enabled, intervalMs, stop, tick, token]);

  return { data, loading, error, refresh: tick, stop };
}
