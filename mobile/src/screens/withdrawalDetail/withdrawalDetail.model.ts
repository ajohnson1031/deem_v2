import type { WithdrawalDto } from "@/src/lib/contracts";

export type WithdrawalDetailRow = {
  label: string;
  value: string;
};

export type WithdrawalDetailModel = {
  title: string;
  loading: boolean;
  error?: string | null;

  // Present once a withdrawal has loaded, regardless of status.
  stage: "loading" | "pending" | "completed" | "failed" | null;
  amountLabel: string;
  statusLabel: string;
  percent: number;
  isTerminal: boolean;
  failureReason?: string | null;
  rows: WithdrawalDetailRow[];
  refLabel: string | null;

  actions: {
    primaryLabel: string;
    secondaryLabel: string | null;
  };
};

function formatUsdCents(cents?: number | null) {
  if (typeof cents !== "number") return "—";
  return `$${(cents / 100).toFixed(2)}`;
}

function formatDate(value?: string | null) {
  if (!value) return "—";

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;

  return parsed.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function createWithdrawalDetailModel({
  withdrawal,
  loading,
  error,
}: {
  withdrawal: WithdrawalDto | null;
  loading: boolean;
  error?: string | null;
}): WithdrawalDetailModel {
  if (loading && !withdrawal) {
    return {
      title: "Withdrawal",
      loading: true,
      error,
      stage: "loading",
      amountLabel: "",
      statusLabel: "",
      percent: 0,
      isTerminal: false,
      rows: [],
      refLabel: null,
      actions: { primaryLabel: "Back to Wallet", secondaryLabel: null },
    };
  }

  if (!withdrawal) {
    return {
      title: "Withdrawal",
      loading: false,
      error,
      stage: null,
      amountLabel: "",
      statusLabel: "",
      percent: 0,
      isTerminal: false,
      rows: [],
      refLabel: null,
      actions: { primaryLabel: "Back to Wallet", secondaryLabel: null },
    };
  }

  const isFailed = withdrawal.status === "FAILED";
  const isComplete = withdrawal.status === "COMPLETED";
  const stage: WithdrawalDetailModel["stage"] = isFailed
    ? "failed"
    : isComplete
      ? "completed"
      : "pending";

  // displayLabel already includes the masked suffix — only build it
  // manually from provider+masked when displayLabel is missing.
  const destinationLabel = withdrawal.bankAccount
    ? (withdrawal.bankAccount.displayLabel ??
      `${withdrawal.bankAccount.provider ?? "Bank account"} ${withdrawal.bankAccount.masked ?? ""}`.trim())
    : "—";

  return {
    title: "Withdrawal",
    loading: false,
    error,
    stage,
    amountLabel: formatUsdCents(withdrawal.netAmount?.cents),
    statusLabel: withdrawal.displayStatus ?? "Processing",
    percent: withdrawal.processingPercent ?? 0,
    isTerminal: Boolean(withdrawal.isTerminal),
    failureReason: withdrawal.failureReason,
    rows: [
      { label: "Amount (XRP)", value: `${withdrawal.xrpAmount.toFixed(2)} XRP` },
      { label: "Fee", value: formatUsdCents(withdrawal.fees?.cents) },
      { label: "Destination", value: destinationLabel },
      { label: "Submitted", value: formatDate(withdrawal.createdAt) },
      {
        label: isComplete ? "Completed" : "Estimated Arrival",
        value: isComplete ? formatDate(withdrawal.updatedAt) : "1–2 business days",
      },
    ],
    refLabel: withdrawal.id ? `Ref: ${withdrawal.id}` : null,
    actions: {
      primaryLabel: isFailed ? "Try Again" : "Back to Wallet",
      secondaryLabel: isFailed ? "Back to Wallet" : null,
    },
  };
}
