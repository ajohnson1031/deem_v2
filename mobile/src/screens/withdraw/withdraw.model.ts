import type { BalanceResponse, BankAccountDto } from "@/src/lib/contracts";

export type WithdrawShortcutKey = "25" | "50" | "75" | "max";

export type WithdrawShortcut = {
  key: WithdrawShortcutKey;
  label: string;
  selected: boolean;
};

export type WithdrawModelInput = {
  balance: BalanceResponse | null;
  rate: number | null;
  xrpAmount: string;
  selectedShortcut?: WithdrawShortcutKey | null;
  bankAccounts: BankAccountDto[];
  selectedBankAccountId?: string | null;
  loading: boolean;
  error?: string | null;
};

export type WithdrawModel = {
  title: string;
  subtitle: string;
  available: {
    label: string;
    xrpValue: string;
    usdValue: string;
  };
  amount: {
    value: string;
    hint: string;
    usdEstimateLabel: string;
    validationMessage: string | null;
  };
  shortcuts: WithdrawShortcut[];
  destination: {
    title: string;
    label: string;
    helper: string;
    statusLabel: string;
    tappable: boolean;
  } | null;
  actions: {
    reviewLabel: string;
    canReview: boolean;
    disabledReason: string | null;
  };
  state: {
    loading: boolean;
    error?: string | null;
  };
  selectedXrpAmount: number;
  selectedBankAccountId: string | null;
};

function normalizeXrp(balance: BalanceResponse | null): number {
  const wallet = balance?.wallet ?? null;

  if (!wallet) return 0;
  if (typeof wallet.xrp === "number") return wallet.xrp;

  if (typeof wallet.xrp === "string") {
    const parsed = Number(wallet.xrp);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  if (typeof wallet.xrpDrops === "number") return wallet.xrpDrops / 1_000_000;

  return 0;
}

function formatXrp(value: number) {
  return `${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  })} XRP`;
}

function parseXrp(value: string) {
  const parsed = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function getAmountValidationMessage({
  xrpAmount,
  xrpAvailable,
}: {
  xrpAmount: number;
  xrpAvailable: number;
}) {
  if (xrpAmount <= 0) return "Enter an amount greater than 0.";
  if (xrpAmount > xrpAvailable) return "Amount exceeds your available balance.";

  return null;
}

export type WithdrawEntryDecision = "verify" | "link" | "amount";

// Checked in this order, no intermediate screen in between: identity
// verification gates the bank-link/withdraw step specifically, so it's
// always resolved first regardless of bank-link state — a user who is both
// unverified and unlinked lands on verification, not Link Account.
export function resolveWithdrawEntry({
  kycStatus,
  bankAccountCount,
}: {
  kycStatus: string;
  bankAccountCount: number;
}): WithdrawEntryDecision {
  if (kycStatus !== "VERIFIED") return "verify";
  if (bankAccountCount === 0) return "link";

  return "amount";
}

function primaryBankAccount(bankAccounts: BankAccountDto[], selectedId?: string | null) {
  if (selectedId) {
    const match = bankAccounts.find((account) => account.id === selectedId);
    if (match) return match;
  }

  return bankAccounts.find((account) => account.isPrimary) ?? bankAccounts[0] ?? null;
}

export function createWithdrawModel({
  balance,
  rate,
  xrpAmount,
  selectedShortcut = null,
  bankAccounts,
  selectedBankAccountId = null,
  loading,
  error,
}: WithdrawModelInput): WithdrawModel {
  const xrpAvailable = normalizeXrp(balance);
  const effectiveRate = rate && rate > 0 ? rate : 1;
  const usdAvailable = xrpAvailable / effectiveRate;
  const selectedXrpAmount = parseXrp(xrpAmount);
  const validationMessage = getAmountValidationMessage({
    xrpAmount: selectedXrpAmount,
    xrpAvailable,
  });

  const account = primaryBankAccount(bankAccounts, selectedBankAccountId);
  const canReview = !validationMessage && !loading && Boolean(account);

  return {
    title: "Withdraw",
    subtitle: "Move available XRP value to your linked bank account.",
    available: {
      label: "Available balance",
      xrpValue: formatXrp(xrpAvailable),
      usdValue: `$${usdAvailable.toFixed(2)}`,
    },
    amount: {
      value: xrpAmount,
      hint: "Tap to enter an exact amount",
      usdEstimateLabel: `≈ $${(selectedXrpAmount / effectiveRate).toFixed(2)}`,
      validationMessage,
    },
    shortcuts: [
      { key: "25", label: "25%", selected: selectedShortcut === "25" },
      { key: "50", label: "50%", selected: selectedShortcut === "50" },
      { key: "75", label: "75%", selected: selectedShortcut === "75" },
      { key: "max", label: "Max", selected: selectedShortcut === "max" },
    ],
    // The name line is just the institution (e.g. "Chase") — displayLabel
    // already bakes in the masked digits (e.g. "Chase •••• 4321"), which
    // would duplicate the masked helper line below it if used here.
    destination: account
      ? {
          title: "Destination",
          label: account.provider ?? account.displayLabel ?? "Bank account",
          helper: account.isPrimary ? `${account.masked ?? ""} · Primary` : (account.masked ?? ""),
          statusLabel: account.isPrimary ? "Primary" : "",
          tappable: bankAccounts.length > 1,
        }
      : null,
    actions: {
      reviewLabel: loading ? "Preparing…" : "Review Withdrawal",
      canReview,
      disabledReason: loading
        ? "Preparing your withdrawal review."
        : !account
          ? "Link a bank account to continue."
          : validationMessage,
    },
    state: { loading, error },
    selectedXrpAmount,
    selectedBankAccountId: account?.id ?? null,
  };
}
