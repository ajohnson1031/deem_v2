// src/modules/kyc/logic.ts
//
// Pure helpers for KYC submission status, kept free of Prisma so they're
// unit-testable without a database. Mirrors withdrawals/logic.ts's
// getWithdrawalDisplayStatus shape so the mobile poll hook has an identical
// stop condition.

export type KycDisplayStatus = {
  displayStatus: string;
  isTerminal: boolean;
};

export function getKycDisplayStatus(
  status: string,
  rejectionReason?: string | null,
): KycDisplayStatus {
  switch (status) {
    case "NOT_STARTED":
      return { displayStatus: "Not started", isTerminal: false };

    case "PENDING":
      return { displayStatus: "Reviewing your information", isTerminal: false };

    case "VERIFIED":
      return { displayStatus: "Verified", isTerminal: true };

    case "REJECTED":
      return {
        displayStatus: rejectionReason ? `Needs more info: ${rejectionReason}` : "Needs more info",
        isTerminal: true,
      };

    default:
      return { displayStatus: "Not started", isTerminal: false };
  }
}
