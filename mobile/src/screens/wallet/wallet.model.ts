import type { BalanceResponse, WalletDto } from "@/src/lib/contracts";

export type WalletActionKey = "deposit" | "withdraw" | "send" | "refresh" | "activity";

export type WalletAction = {
  key: WalletActionKey;
  label: string;
  description: string;
};

export type WalletLinkedAccount = {
  id: string;
  name: string;
  masked: string;
  primary?: boolean;
};

export type WalletBalanceRow = {
  label: string;
  value: string;
};

export type WalletModelInput = {
  balance: BalanceResponse | null;
  loading: boolean;
  refreshing: boolean;
  error?: string | null;
};

export type WalletModel = {
  title: string;
  visibilityLabel: string;
  hero: {
    label: string;
    cryptoValue: string;
    fiatValue: string;
    trendLabel: string;
  };
  actions: WalletAction[];
  linkedAccountsTitle: string;
  linkedAccounts: WalletLinkedAccount[];
  xrpTitle: string;
  xrpRows: WalletBalanceRow[];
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
  if (typeof value !== "number") return "0.00 XRP";

  return `${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  })} XRP`;
}

function formatUsdEstimate(value: number | null) {
  if (typeof value !== "number") return "$0.00 USD";

  return `$${(value * 2.63).toFixed(2)} USD`;
}

export function createWalletModel({
  balance,
  loading,
  refreshing,
  error,
}: WalletModelInput): WalletModel {
  const wallet = balance?.wallet ?? null;
  const xrp = normalizeXrp(wallet);
  const hasWallet = Boolean(wallet?.id);

  return {
    title: "Wallet",
    visibilityLabel: "Toggle balance visibility",
    hero: {
      label: "Total Balance",
      cryptoValue: formatXrpAmount(xrp),
      fiatValue: formatUsdEstimate(xrp),
      trendLabel: refreshing ? "Refreshing…" : "Live XRP balance",
    },
    actions: [
      {
        key: "deposit",
        label: "Deposit",
        description: "Add value into your Deem wallet.",
      },
      {
        key: "withdraw",
        label: "Withdraw",
        description: "Move XRP value to a linked payout account.",
      },
      {
        key: "send",
        label: "Send",
        description: "Send XRP to another destination.",
      },
    ],
    linkedAccountsTitle: "Linked Accounts",
    linkedAccounts: [
      {
        id: "checking",
        name: "Checking",
        masked: "Chase •••• 4321",
        primary: true,
      },
      {
        id: "wells",
        name: "Wells Fargo",
        masked: "•••• 9876",
      },
    ],
    xrpTitle: "XRP",
    xrpRows: [
      {
        label: "Available",
        value: formatXrpAmount(xrp),
      },
      {
        label: "In Conversions",
        value: "0.00 XRP",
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
