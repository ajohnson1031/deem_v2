// src/modules/withdrawals/logic.ts
//
// Pure helpers for withdrawal fee/amount math and display status, kept free
// of Prisma so they're unit-testable without a database.

// Flat placeholder fee — no real ACH fee schedule exists anywhere in this
// app yet. ACH fees are typically flat rather than percentage-based (unlike
// the conversion flow's assumed 2%), so this is a reasonable stand-in until
// a real fee schedule is available. See MOCK_XRP_USD_RATE in
// src/lib/rates.ts for the matching rate assumption.
export const WITHDRAWAL_FEE_CENTS = 50;

export function usdCentsFromXrp(xrpAmount: number, rate: number): number {
  return Math.round((xrpAmount / rate) * 100);
}

export function netCentsAfterFee(usdCents: number, feeCents = WITHDRAWAL_FEE_CENTS): number {
  return Math.max(0, usdCents - feeCents);
}

export type WithdrawalStage = "pending" | "processing" | "completed" | "failed";

export type WithdrawalDisplayStatus = {
  displayStatus: string;
  displaySubtitle: string;
  processingPercent: number;
  percentComplete: number;
  isTerminal: boolean;
  currentStage: WithdrawalStage;
  estimatedCompletionMinutes: number | null;
};

export function getWithdrawalDisplayStatus(
  status: string,
  failureReason?: string | null,
): WithdrawalDisplayStatus {
  switch (status) {
    case "PENDING":
      return {
        displayStatus: "Submitting withdrawal",
        displaySubtitle: "Submitting your withdrawal…",
        processingPercent: 20,
        percentComplete: 20,
        isTerminal: false,
        currentStage: "pending",
        estimatedCompletionMinutes: 1,
      };

    case "PROCESSING":
      return {
        displayStatus: "Processing",
        displaySubtitle: "Sending your payout…",
        processingPercent: 60,
        percentComplete: 60,
        isTerminal: false,
        currentStage: "processing",
        estimatedCompletionMinutes: 1,
      };

    case "COMPLETED":
      return {
        displayStatus: "Completed",
        displaySubtitle: "Withdrawal submitted",
        processingPercent: 100,
        percentComplete: 100,
        isTerminal: true,
        currentStage: "completed",
        estimatedCompletionMinutes: null,
      };

    case "FAILED":
      return {
        displayStatus: "Failed",
        displaySubtitle: failureReason ? `Failed: ${failureReason}` : "Something went wrong",
        processingPercent: 100,
        percentComplete: 100,
        isTerminal: true,
        currentStage: "failed",
        estimatedCompletionMinutes: null,
      };

    default:
      return {
        displayStatus: "Processing",
        displaySubtitle: "In progress",
        processingPercent: 50,
        percentComplete: 50,
        isTerminal: false,
        currentStage: "processing",
        estimatedCompletionMinutes: 2,
      };
  }
}
