import type { BalanceResponse } from "@/src/lib/contracts";

export type WithdrawShortcutKey = "25" | "50" | "75" | "max";

export type WithdrawShortcut = {
  key: WithdrawShortcutKey;
  label: string;
  selected: boolean;
};

export type WithdrawRow = {
  label: string;
  value: string;
};

export type WithdrawModelInput = {
  balance: BalanceResponse | null;
  amountUsd: string;
  selectedShortcut?: WithdrawShortcutKey | null;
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
    label: string;
    value: string;
    placeholder: string;
    helper: string;
  };
  shortcuts: WithdrawShortcut[];
  destination: {
    title: string;
    label: string;
    helper: string;
  };
  estimate: {
    title: string;
    rows: WithdrawRow[];
  };
  actions: {
    reviewLabel: string;
    backLabel: string;
    canReview: boolean;
  };
  state: {
    loading: boolean;
    error?: string | null;
  };
};

function normalizeXrp(balance: BalanceResponse | null) {
  const wallet = balance?.wallet ?? null;

  if (!wallet) return 145.28;

  if (typeof wallet.xrp === "number") return wallet.xrp;

  if (typeof wallet.xrp === "string") {
    const parsed = Number(wallet.xrp);
    return Number.isFinite(parsed) ? parsed : 145.28;
  }

  if (typeof wallet.xrpDrops === "number") {
    return wallet.xrpDrops / 1_000_000;
  }

  return 145.28;
}

function formatXrp(value: number) {
  return `${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  })} XRP`;
}

function parseUsd(value: string) {
  const parsed = Number(value.replace(/[^0-9.]/g, ""));

  return Number.isFinite(parsed) ? parsed : 0;
}

export function createWithdrawModel({
  balance,
  amountUsd,
  selectedShortcut = null,
  loading,
  error,
}: WithdrawModelInput): WithdrawModel {
  const xrpAvailable = normalizeXrp(balance);
  const usdAvailable = xrpAvailable * 2.63;
  const usdAmount = parseUsd(amountUsd);
  const estimatedXrp = usdAmount > 0 ? usdAmount / 2.63 : 0;

  return {
    title: "Withdraw",
    subtitle: "Move available XRP value to your linked bank account.",
    available: {
      label: "Available Balance",
      xrpValue: formatXrp(xrpAvailable),
      usdValue: `$${usdAvailable.toFixed(2)} USD`,
    },
    amount: {
      label: "USD Amount",
      value: amountUsd,
      placeholder: "50.00",
      helper: "Choose an amount to withdraw.",
    },
    shortcuts: [
      {
        key: "25",
        label: "25%",
        selected: selectedShortcut === "25",
      },
      {
        key: "50",
        label: "50%",
        selected: selectedShortcut === "50",
      },
      {
        key: "75",
        label: "75%",
        selected: selectedShortcut === "75",
      },
      {
        key: "max",
        label: "Max",
        selected: selectedShortcut === "max",
      },
    ],
    destination: {
      title: "Bank",
      label: "Chase Checking",
      helper: "Primary •••• 4321",
    },
    estimate: {
      title: "Withdrawal Estimate",
      rows: [
        {
          label: "USD Amount",
          value: usdAmount > 0 ? `$${usdAmount.toFixed(2)}` : "—",
        },
        {
          label: "Estimated XRP",
          value: estimatedXrp > 0 ? formatXrp(estimatedXrp) : "—",
        },
        {
          label: "Estimated Arrival",
          value: "1–2 business days",
        },
      ],
    },
    actions: {
      reviewLabel: loading ? "Preparing Review…" : "Review Withdrawal",
      backLabel: "Back",
      canReview: usdAmount > 0 && estimatedXrp <= xrpAvailable && !loading,
    },
    state: {
      loading,
      error,
    },
  };
}
