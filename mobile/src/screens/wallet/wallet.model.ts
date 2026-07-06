import type { BalanceResponse, WalletDto } from "@/src/lib/contracts";

export type WalletMetric = {
  label: string;
  value: string;
  description: string;
};

export type WalletModelInput = {
  balance: BalanceResponse | null;
  loading: boolean;
  refreshing: boolean;
  error?: string | null;
};

export type WalletModel = {
  title: string;
  subtitle: string;
  hero: {
    title: string;
    fiatValue: string;
    cryptoValue: string;
    subtitle: string;
    trendLabel: string;
  };
  metrics: WalletMetric[];
  empty: {
    title: string;
    description: string;
  };
  state: {
    loading: boolean;
    refreshing: boolean;
    error?: string | null;
    hasWallet: boolean;
  };
};

function normalizeXrp(wallet?: WalletDto | null) {
  if (!wallet) return null;

  if (typeof wallet.xrp === "number") return wallet.xrp;
  if (typeof wallet.xrp === "string") {
    const parsed = Number(wallet.xrp);
    return Number.isFinite(parsed) ? parsed : null;
  }

  if (typeof wallet.xrpDrops === "number") {
    return wallet.xrpDrops / 1_000_000;
  }

  return null;
}

function formatXrpAmount(value: number | null) {
  if (typeof value !== "number") return "0 XRP";

  return `${value.toLocaleString(undefined, {
    maximumFractionDigits: 6,
  })} XRP`;
}

export function createWalletModel({
  balance,
  loading,
  refreshing,
  error,
}: WalletModelInput): WalletModel {
  const wallet = balance?.wallet ?? null;
  const xrp = normalizeXrp(wallet);
  const xrpLabel = formatXrpAmount(xrp);
  const hasWallet = Boolean(wallet?.id);

  return {
    title: "Wallet",
    subtitle: "Review your XRP balance and custodial wallet status.",
    hero: {
      title: "XRP Balance",
      fiatValue: "Custodial wallet",
      cryptoValue: xrpLabel,
      subtitle: hasWallet ? `Wallet ID: ${wallet?.id}` : "No wallet record found yet.",
      trendLabel: refreshing ? "Refreshing…" : "Available balance",
    },
    metrics: [
      {
        label: "Wallet status",
        value: hasWallet ? "Active" : "Pending",
        description: hasWallet
          ? "A custodial XRP wallet is available for this account."
          : "A wallet will appear after balance data is available.",
      },
      {
        label: "Balance source",
        value: wallet?.xrpDrops != null ? "Drops" : wallet?.xrp != null ? "XRP" : "Unavailable",
        description: "Shows how the backend returned the balance.",
      },
      {
        label: "Network",
        value: "XRP Ledger",
        description: "Conversions settle into XRP accounting before cashout.",
      },
    ],
    empty: {
      title: "No wallet balance yet",
      description: "Complete a conversion to populate your XRP wallet balance.",
    },
    state: {
      loading,
      refreshing,
      error,
      hasWallet,
    },
  };
}
