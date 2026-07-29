// src/lib/kycTransitions.ts
//
// Simpler than withdrawalTransitions.ts — no child event-log table, since a
// KycSubmission is a single upserted row (no history needed for this demo
// feature). Just keeps KycSubmission.status and User.kycStatus in sync in
// one transaction.
import type { KycStatus, Prisma, PrismaClient } from "@prisma/client";

type DbClient = PrismaClient | Prisma.TransactionClient;

export async function transitionKycStatus({
  db,
  userId,
  to,
  rejectionReason,
}: {
  db: DbClient;
  userId: string;
  to: KycStatus;
  rejectionReason?: string | null;
}) {
  // Only REJECTED carries a reason — clear it on every other transition
  // (VERIFIED, or a fresh PENDING resubmit) so a stale rejection reason
  // never lingers next to a later status.
  const nextRejectionReason = to === "REJECTED" ? (rejectionReason ?? "Needs more info") : null;

  const [submission] = await db.$transaction([
    db.kycSubmission.update({
      where: { userId },
      data: { status: to, rejectionReason: nextRejectionReason },
    }),
    db.user.update({
      where: { id: userId },
      data: { kycStatus: to },
    }),
  ]);

  return submission;
}
