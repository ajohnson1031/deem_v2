import type { BalanceResponse, BankAccountDto, WalletDto } from "@/src/lib/contracts";

export type WalletActionKey = "withdraw" | "linkAccount" | "refresh" | "activity";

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
  institutionKey: "chase" | "wells" | "boa";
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
  bankAccounts?: BankAccountDto[] | null;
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
  accountRequiredAlert: {
    title: string;
    description: string;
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
    return "0.00 XRP";
  }

  return `${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  })} XRP`;
}

function displayUsdEstimate(wallet?: WalletDto | null) {
  const value = normalizeXrp(wallet);

  if (typeof value !== "number" || value <= 0) {
    return "$0.00 USD";
  }

  return `$${(value * 2.63).toFixed(2)} USD`;
}

function displayAvailableXrp(wallet?: WalletDto | null) {
  return displayXrpAmount(wallet);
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
  if (!hasFundedBalance(wallet)) return "No balance yet";

  return "Live XRP balance";
}

function createWalletActions({
  fundedBalance,
  lowBalance,
  hasLinkedAccounts,
  refreshing,
}: {
  fundedBalance: boolean;
  lowBalance: boolean;
  hasLinkedAccounts: boolean;
  refreshing: boolean;
}): WalletAction[] {
  if (refreshing) {
    return [
      {
        key: "withdraw",
        label: "Withdraw",
        description: "Available after balance refresh completes.",
        disabled: true,
      },
      {
        key: "linkAccount",
        label: "Link Account",
        description: "Manage the bank accounts used for payouts.",
      },
    ];
  }

  // Withdrawals require a linked bank account — this is a required gate, not a
  // soft nudge (see App Flow Map: Wallet action decision → "No linked account: Required").
  const withdrawDisabled = !hasLinkedAccounts || !fundedBalance || lowBalance;

  return [
    {
      key: "withdraw",
      label: "Withdraw",
      description: !hasLinkedAccounts
        ? "Link a bank account to enable withdrawals."
        : fundedBalance && !lowBalance
          ? "Move XRP value to a linked payout account."
          : "Available after your wallet has enough XRP.",
      disabled: withdrawDisabled,
    },
    {
      key: "linkAccount",
      label: "Link Account",
      description: hasLinkedAccounts
        ? "Manage the bank accounts used for payouts."
        : "Required before you can withdraw.",
      emphasized: !hasLinkedAccounts,
    },
  ];
}

function inferInstitutionKey(label?: string): WalletLinkedAccount["institutionKey"] {
  const normalized = (label ?? "").toLowerCase();

  if (normalized.includes("wells")) return "wells";
  if (normalized.includes("america")) return "boa";

  return "chase";
}

function createLinkedAccounts(bankAccounts?: BankAccountDto[] | null): WalletLinkedAccount[] {
  if (!bankAccounts || bankAccounts.length === 0) return [];

  return bankAccounts.map((account) => {
    const name = account.provider ?? account.displayLabel ?? "Linked account";
    const primary = Boolean(account.isPrimary);

    return {
      id: account.id,
      institutionKey: inferInstitutionKey(name),
      name,
      masked: account.masked ?? "",
      statusLabel: primary ? "Primary" : "Backup",
      actionLabel: primary ? "Primary payout account" : "Backup payout account",
      primary,
    };
  });
}

export function createWalletModel({
  balance,
  bankAccounts,
  loading,
  refreshing,
  error,
}: WalletModelInput): WalletModel {
  const wallet = balance?.wallet ?? null;
  const hasWallet = Boolean(wallet?.id);
  const fundedBalance = hasFundedBalance(wallet);
  const lowBalance = hasLowBalance(wallet);
  const linkedAccounts = createLinkedAccounts(bankAccounts);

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
    actions: createWalletActions({
      fundedBalance,
      lowBalance,
      hasLinkedAccounts: linkedAccounts.length > 0,
      refreshing,
    }),
    linkedAccountsTitle: "Linked Accounts",
    linkedAccountsDescription: "Bank accounts used for withdrawals and payout routing.",
    linkedAccounts,
    xrpTitle: "XRP Balances",
    xrpDescription: fundedBalance
      ? "Your live XRP balance and funds currently moving through conversions."
      : "Your XRP balance will appear here after your first completed conversion.",
    xrpRows: [
      {
        label: "Available",
        value: displayAvailableXrp(wallet),
        helper: fundedBalance
          ? "Ready to withdraw or keep in your Deem wallet."
          : "No XRP yet — complete a conversion to fund your wallet.",
        tone: lowBalance ? "danger" : "default",
      },
      {
        label: "In Conversions",
        value: "0.00 XRP",
        helper: "XRP value still moving through active conversions.",
      },
    ],
    accountRequiredAlert: {
      title: "Link a bank account to withdraw",
      description:
        "Withdrawals require a linked bank account. This step is required before you can cash out.",
    },
    emptyStates: {
      wallet: {
        title: "Wallet ready",
        description: "Complete your first conversion to fund your wallet with live XRP.",
        actionLabel: "Add Card",
      },
      linkedAccounts: {
        title: "No linked accounts",
        description: "Link a bank account before withdrawing XRP.",
        actionLabel: "Link Account",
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
