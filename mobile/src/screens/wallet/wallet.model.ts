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
  institutionKey: "chase" | "wells" | "boa" | "usdc";
  statusLabel: string;
  actionLabel: string;
  primary?: boolean;
};

export type WalletBalanceRow = {
  label: string;
  value: string;
  helper: string;
  tone?: "default" | "danger";
};

export type WalletEmptyState = {
  title: string;
  description: string;
  actionLabel?: string;
};

export type WalletModelInput = {
  balance: BalanceResponse | null;
  loading: boolean;
  refreshing: boolean;
  error?: string | null;
};

export type WalletModel = {
  figmaSsotNode: "127:252";
  figmaSsotName: "Wallet — Editable Light Mode Screen Set";
  title: string;
  hero: {
    label: string;
    cryptoValue: string;
    fiatValue: string;
    trendLabel: string;
    lowBalance: boolean;
  };
  actions: WalletAction[];
  linkedAccountsTitle: string;
  linkedAccountsDescription: string;
  linkedAccounts: WalletLinkedAccount[];
  xrpTitle: string;
  xrpDescription: string;
  xrpRows: WalletBalanceRow[];
  sendPreview: {
    title: string;
    toLabel: string;
    toValue: string;
    amountLabel: string;
    amountValue: string;
    amountUsd: string;
    feeLabel: string;
    feeValue: string;
    feeUsd: string;
    sendLabel: string;
    sendValue: string;
    sendUsd: string;
    ctaLabel: string;
    arrivalLabel: string;
  };
  emptyStates: {
    wallet: WalletEmptyState;
    linkedAccounts: WalletEmptyState;
    conversions: WalletEmptyState;
    lowBalance: WalletEmptyState;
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
    lowBalance: boolean;
    hasLinkedAccounts: boolean;
    hasConversions: boolean;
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

function hasLowBalance(wallet?: WalletDto | null) {
  const value = normalizeXrp(wallet);

  return typeof value === "number" && value > 0 && value < 10;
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
  if (hasLowBalance(wallet)) return "Low balance";
  if (!hasFundedBalance(wallet)) return "Estimated balance until your first conversion";

  return "Live XRP balance";
}

function createWalletActions({
  fundedBalance,
  lowBalance,
  refreshing,
}: {
  fundedBalance: boolean;
  lowBalance: boolean;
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
      emphasized: !fundedBalance || lowBalance,
    },
    {
      key: "withdraw",
      label: "Withdraw",
      description:
        fundedBalance && !lowBalance
          ? "Move XRP value to a linked payout account."
          : "Available after your wallet has enough XRP.",
      disabled: !fundedBalance || lowBalance,
    },
    {
      key: "send",
      label: "Send",
      description:
        fundedBalance && !lowBalance
          ? "Send XRP to another destination."
          : "Available after your wallet has enough XRP.",
      disabled: !fundedBalance || lowBalance,
      emphasized: fundedBalance && !lowBalance,
    },
  ];
}

function createLinkedAccounts(): WalletLinkedAccount[] {
  return [
    {
      id: "chase",
      institutionKey: "chase",
      name: "Chase Checking",
      masked: "•••• 4321",
      statusLabel: "Primary",
      actionLabel: "Primary payout account",
      primary: true,
    },
    {
      id: "wells",
      institutionKey: "wells",
      name: "Wells Fargo",
      masked: "•••• 9876",
      statusLabel: "Backup",
      actionLabel: "Backup payout account",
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
  const lowBalance = hasLowBalance(wallet);
  const linkedAccounts = createLinkedAccounts();

  return {
    figmaSsotNode: "127:252",
    figmaSsotName: "Wallet — Editable Light Mode Screen Set",
    title: "Wallet",
    hero: {
      label: "Total Balance",
      cryptoValue: displayXrpAmount(wallet),
      fiatValue: displayUsdEstimate(wallet),
      trendLabel: displayTrendLabel({ wallet, refreshing }),
      lowBalance,
    },
    actions: createWalletActions({ fundedBalance, lowBalance, refreshing }),
    linkedAccountsTitle: "Linked Accounts",
    linkedAccountsDescription: "Bank accounts used for withdrawals and payout routing.",
    linkedAccounts,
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
        tone: lowBalance ? "danger" : "default",
      },
      {
        label: "In Conversions",
        value: "0.00 XRP",
        helper: "XRP value still moving through active conversions.",
      },
    ],
    sendPreview: {
      title: "Send XRP",
      toLabel: "To",
      toValue: "Chase Checking •••• 4321",
      amountLabel: "Amount",
      amountValue: "25.00 XRP",
      amountUsd: "$65.97 USD",
      feeLabel: "Fee",
      feeValue: "0.10 XRP",
      feeUsd: "$0.26 USD",
      sendLabel: "You’ll Send",
      sendValue: "25.10 XRP",
      sendUsd: "$66.23 USD",
      ctaLabel: "Review & Send",
      arrivalLabel: "Est. Arrival: ~1 minute",
    },
    emptyStates: {
      wallet: {
        title: "Wallet ready",
        description:
          "Complete your first conversion to replace the estimated balance with live XRP.",
        actionLabel: "Add Card",
      },
      linkedAccounts: {
        title: "No linked accounts",
        description: "Link a payout account before sending or withdrawing XRP.",
        actionLabel: "Link Bank",
      },
      conversions: {
        title: "No conversions yet",
        description: "Completed and in-progress XRP conversions will appear here.",
        actionLabel: "Add Card",
      },
      lowBalance: {
        title: "Low balance",
        description: "Add funds or complete a conversion to enable withdrawals.",
        actionLabel: "Add Funds",
      },
    },
    recovery: {
      loadingTitle: "Loading wallet…",
      loadingDescription: "Fetching your latest balance, linked accounts, and XRP availability.",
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
      lowBalance,
      hasLinkedAccounts: linkedAccounts.length > 0,
      hasConversions: fundedBalance,
      showWallet: true,
    },
  };
}
