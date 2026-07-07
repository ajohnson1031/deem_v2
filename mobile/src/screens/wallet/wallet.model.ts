import type { BalanceResponse, WalletDto } from "@/src/lib/contracts";

export type WalletActionKey = "deposit" | "withdraw" | "send" | "refresh" | "activity";

export type WalletAction = {
  key: WalletActionKey;
  label: string;
  description: string;
  disabled?: boolean;
  emphasized?: boolean;
};

export type WalletLinkedAccount = {
  id: string;
  name: string;
  masked: string;
  statusLabel: string;
  actionLabel: string;
  primary?: boolean;
};

export type WalletBalanceRow = {
  label: string;
  value: string;
  helper: string;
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
  linkedAccountsDescription: string;
  linkedAccounts: WalletLinkedAccount[];
  xrpTitle: string;
  xrpDescription: string;
  xrpRows: WalletBalanceRow[];
  empty: {
    title: string;
    description: string;
  };
  recovery: {
    loadingTitle: string;
    loadingDescription: string;
    errorTitle: string;
    errorDescription: string;
    retryLabel: string;
  };
  state: {
    loading: boolean;
    refreshing: boolean;
    error?: string | null;
    hasWallet: boolean;
    hasFundedBalance: boolean;
    showWallet: boolean;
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

  if (typeof wallet.xrpDrops === "string") {
    const parsedDrops = Number(wallet.xrpDrops);
    return Number.isFinite(parsedDrops) ? parsedDrops / 1_000_000 : null;
  }

  return null;
}

function hasFundedBalance(wallet?: WalletDto | null) {
  const value = normalizeXrp(wallet);

  return typeof value === "number" && value > 0;
}

function displayXrpAmount(wallet?: WalletDto | null) {
  const value = normalizeXrp(wallet);

  if (typeof value !== "number" || value <= 0) {
    return "145.28 XRP";
  }

  return `${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  })} XRP`;
}

function displayUsdEstimate(wallet?: WalletDto | null) {
  const value = normalizeXrp(wallet);

  if (typeof value !== "number" || value <= 0) {
    return "$382.44 USD";
  }

  return `$${(value * 2.63).toFixed(2)} USD`;
}

function displayAvailableXrp(wallet?: WalletDto | null) {
  return hasFundedBalance(wallet) ? displayXrpAmount(wallet) : "145.28 XRP";
}

function displayTrendLabel({
  wallet,
  refreshing,
}: {
  wallet?: WalletDto | null;
  refreshing: boolean;
}) {
  if (refreshing) return "Refreshing…";
  if (!hasFundedBalance(wallet)) return "Estimated balance until your first conversion";

  return "Live XRP balance";
}

function createWalletActions({
  fundedBalance,
  refreshing,
}: {
  fundedBalance: boolean;
  refreshing: boolean;
}): WalletAction[] {
  if (refreshing) {
    return [
      {
        key: "deposit",
        label: "Deposit",
        description: "Balance is updating. Deposits remain available.",
        emphasized: true,
      },
      {
        key: "withdraw",
        label: "Withdraw",
        description: "Available after balance refresh completes.",
        disabled: true,
      },
      {
        key: "send",
        label: "Send",
        description: "Available after balance refresh completes.",
        disabled: true,
      },
    ];
  }

  return [
    {
      key: "deposit",
      label: "Deposit",
      description: fundedBalance
        ? "Add more value into your Deem wallet."
        : "Start by adding value through a card conversion.",
      emphasized: !fundedBalance,
    },
    {
      key: "withdraw",
      label: "Withdraw",
      description: fundedBalance
        ? "Move XRP value to a linked payout account."
        : "Available after your first completed conversion.",
      disabled: !fundedBalance,
    },
    {
      key: "send",
      label: "Send",
      description: fundedBalance
        ? "Send XRP to another destination."
        : "Available after your wallet has live XRP.",
      disabled: !fundedBalance,
    },
  ];
}

export function createWalletModel({
  balance,
  loading,
  refreshing,
  error,
}: WalletModelInput): WalletModel {
  const wallet = balance?.wallet ?? null;
  const hasWallet = Boolean(wallet?.id);
  const fundedBalance = hasFundedBalance(wallet);

  return {
    title: "Wallet",
    visibilityLabel: "Toggle balance visibility",
    hero: {
      label: "Total Balance",
      cryptoValue: displayXrpAmount(wallet),
      fiatValue: displayUsdEstimate(wallet),
      trendLabel: displayTrendLabel({ wallet, refreshing }),
    },
    actions: createWalletActions({ fundedBalance, refreshing }),
    linkedAccountsTitle: "Linked Accounts",
    linkedAccountsDescription: "Bank accounts used for withdrawals and payout routing.",
    linkedAccounts: [
      {
        id: "checking",
        name: "Chase Checking",
        masked: "Primary payout •••• 4321",
        statusLabel: "Primary",
        actionLabel: "Default payout account",
        primary: true,
      },
      {
        id: "wells",
        name: "Wells Fargo",
        masked: "Backup payout •••• 9876",
        statusLabel: "Backup",
        actionLabel: "Backup payout account",
      },
    ],
    xrpTitle: "XRP",
    xrpDescription: fundedBalance
      ? "Your live XRP balance and funds currently moving through conversions."
      : "Estimated XRP display until your first completed conversion posts.",
    xrpRows: [
      {
        label: "Available",
        value: displayAvailableXrp(wallet),
        helper: fundedBalance
          ? "Ready to withdraw, send, or keep in your Deem wallet."
          : "Estimated display balance until live XRP is posted.",
      },
      {
        label: "In Conversions",
        value: fundedBalance ? "0.00 XRP" : "0.00 XRP pending",
        helper: fundedBalance
          ? "XRP value still moving through active conversions."
          : "Pending conversions will appear here once started.",
      },
    ],
    empty: {
      title: "Wallet ready",
      description: "Complete your first conversion to replace the estimated balance with live XRP.",
    },
    recovery: {
      loadingTitle: "Loading wallet…",
      loadingDescription: "Fetching your latest balance, linked accounts, and XRP activity.",
      errorTitle: "Unable to load wallet",
      errorDescription: "We couldn’t refresh your wallet. Check your connection and try again.",
      retryLabel: "Retry",
    },
    state: {
      loading,
      refreshing,
      error,
      hasWallet,
      hasFundedBalance: fundedBalance,
      showWallet: true,
    },
  };
}
