import * as SecureStore from "expo-secure-store";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

import type { KycStatus as ApiKycStatus } from "@/src/lib/contracts";
import { STORAGE_KEYS } from "@/src/lib/storageKeys";

type KycStatus = ApiKycStatus | null;

// Which post-signup onboarding step (if any) a freshly-created account
// still needs to complete before landing on Home. Transient, in-memory
// only — a returning user's next sign-in never sets this, and once each
// step reports completion the next one takes its place until null.
type PendingOnboardingStep = "profile" | "notifications" | null;

type AuthContextValue = {
  booting: boolean;
  token: string | null;
  userId: string | null;
  kycStatus: KycStatus;
  isAuthenticated: boolean;
  pendingOnboardingStep: PendingOnboardingStep;
  signIn: (payload: {
    token: string;
    userId: string;
    kycStatus?: KycStatus;
    isNewAccount?: boolean;
  }) => Promise<void>;
  signOut: () => Promise<void>;
  setKycStatus: (value: KycStatus) => Promise<void>;
  completeOnboardingStep: (next: PendingOnboardingStep) => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function setStoredItem(key: string, value: string | null) {
  if (!value) {
    await SecureStore.deleteItemAsync(key);
    return;
  }

  await SecureStore.setItemAsync(key, value);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [booting, setBooting] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [kycStatus, setKycStatusState] = useState<KycStatus>(null);
  const [pendingOnboardingStep, setPendingOnboardingStep] = useState<PendingOnboardingStep>(null);

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      try {
        const [storedToken, storedUserId, storedKyc, storedPendingStep] = await Promise.all([
          SecureStore.getItemAsync(STORAGE_KEYS.TOKEN),
          SecureStore.getItemAsync(STORAGE_KEYS.USER_ID),
          SecureStore.getItemAsync(STORAGE_KEYS.KYC_STATUS),
          SecureStore.getItemAsync(STORAGE_KEYS.PENDING_ONBOARDING_STEP),
        ]);

        if (cancelled) return;

        setToken(storedToken ?? null);
        setUserId(storedUserId ?? null);
        setKycStatusState((storedKyc as KycStatus) ?? null);
        setPendingOnboardingStep((storedPendingStep as PendingOnboardingStep) ?? null);
      } catch (error) {
        console.warn("Failed to hydrate auth state from SecureStore", error);

        if (cancelled) return;

        setToken(null);
        setUserId(null);
        setKycStatusState(null);
        setPendingOnboardingStep(null);
      } finally {
        if (!cancelled) {
          setBooting(false);
        }
      }
    }

    hydrate();

    return () => {
      cancelled = true;
    };
  }, []);

  async function signIn(payload: {
    token: string;
    userId: string;
    kycStatus?: KycStatus;
    isNewAccount?: boolean;
  }) {
    const nextKyc = payload.kycStatus ?? null;
    const nextPendingStep: PendingOnboardingStep = payload.isNewAccount ? "profile" : null;

    await Promise.all([
      setStoredItem(STORAGE_KEYS.TOKEN, payload.token),
      setStoredItem(STORAGE_KEYS.USER_ID, payload.userId),
      setStoredItem(STORAGE_KEYS.KYC_STATUS, nextKyc),
      setStoredItem(STORAGE_KEYS.PENDING_ONBOARDING_STEP, nextPendingStep),
    ]);

    setToken(payload.token);
    setUserId(payload.userId);
    setKycStatusState(nextKyc);
    setPendingOnboardingStep(nextPendingStep);
  }

  async function signOut() {
    await Promise.all([
      SecureStore.deleteItemAsync(STORAGE_KEYS.TOKEN),
      SecureStore.deleteItemAsync(STORAGE_KEYS.USER_ID),
      SecureStore.deleteItemAsync(STORAGE_KEYS.KYC_STATUS),
      SecureStore.deleteItemAsync(STORAGE_KEYS.PENDING_ONBOARDING_STEP),
    ]);

    setToken(null);
    setUserId(null);
    setKycStatusState(null);
    setPendingOnboardingStep(null);
  }

  function completeOnboardingStep(next: PendingOnboardingStep) {
    setStoredItem(STORAGE_KEYS.PENDING_ONBOARDING_STEP, next).catch(() => undefined);
    setPendingOnboardingStep(next);
  }

  async function setKycStatus(value: KycStatus) {
    await setStoredItem(STORAGE_KEYS.KYC_STATUS, value);
    setKycStatusState(value);
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      booting,
      token,
      userId,
      kycStatus,
      isAuthenticated: Boolean(token),
      pendingOnboardingStep,
      signIn,
      signOut,
      setKycStatus,
      completeOnboardingStep,
    }),
    [booting, token, userId, kycStatus, pendingOnboardingStep],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return ctx;
}
