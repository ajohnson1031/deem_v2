import type { BankAccountDto } from "@/src/lib/contracts";

export type ConfirmWithdrawalModelInput = {
  xrpAmount: number;
  rate: number | null;
  bankAccount: BankAccountDto | null;
  loading: boolean;
  error?: string | null;
};

export type ConfirmWithdrawalRow = {
  label: string;
  value: string;
  emphasis?: boolean;
};

export type ConfirmWithdrawalModel = {
  title: string;
  rows: ConfirmWithdrawalRow[];
  actions: {
    confirmLabel: string;
    canConfirm: boolean;
  };
  state: {
    loading: boolean;
    error?: string | null;
  };
};

// Kept identical to backend/src/modules/withdrawals/logic.ts's
// WITHDRAWAL_FEE_CENTS placeholder so the preview matches what the server
// will actually charge.
const WITHDRAWAL_FEE_CENTS = 50;

function formatUsd(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function createConfirmWithdrawalModel({
  xrpAmount,
  rate,
  bankAccount,
  loading,
  error,
}: ConfirmWithdrawalModelInput): ConfirmWithdrawalModel {
  const effectiveRate = rate && rate > 0 ? rate : 1;
  const usdCents = Math.round((xrpAmount / effectiveRate) * 100);
  const netCents = Math.max(0, usdCents - WITHDRAWAL_FEE_CENTS);

  // displayLabel already includes the masked suffix (e.g. "Chase •••• 4321")
  // — only build it manually from provider+masked when displayLabel itself
  // is missing, otherwise the masked number would show twice.
  const destinationLabel = bankAccount
    ? (bankAccount.displayLabel ??
      `${bankAccount.provider ?? "Bank account"} ${bankAccount.masked ?? ""}`.trim())
    : "—";

  return {
    title: "Confirm Withdrawal",
    rows: [
      { label: "Amount", value: `${xrpAmount.toFixed(2)} XRP` },
      { label: "USD equivalent", value: formatUsd(usdCents) },
      { label: "Fee", value: formatUsd(WITHDRAWAL_FEE_CENTS) },
      { label: "Destination", value: destinationLabel },
      { label: "You'll Receive", value: formatUsd(netCents), emphasis: true },
      { label: "Estimated Arrival", value: "1–2 business days" },
    ],
    actions: {
      confirmLabel: loading ? "Submitting…" : "Confirm Withdrawal",
      canConfirm: !loading && xrpAmount > 0 && Boolean(bankAccount),
    },
    state: { loading, error },
  };
}
