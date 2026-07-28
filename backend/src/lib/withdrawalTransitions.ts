// src/lib/withdrawalTransitions.ts
import type { Prisma, PrismaClient, WithdrawalStatus } from "@prisma/client";

import { newId } from "./ids.js";

type DbClient = PrismaClient | Prisma.TransactionClient;
type JsonPayload = Prisma.InputJsonObject;

export async function addWithdrawalEvent(
  db: DbClient,
  withdrawalId: string,
  type: string,
  payload: JsonPayload = {},
) {
  return db.withdrawalEvent.create({
    data: {
      id: newId(),
      withdrawalId,
      type,
      payload,
    },
  });
}

export async function transitionWithdrawalStatus({
  db,
  withdrawalId,
  to,
  failureReason,
}: {
  db: DbClient;
  withdrawalId: string;
  to: WithdrawalStatus;
  failureReason?: string | null;
}) {
  const current = await db.withdrawal.findUnique({
    where: { id: withdrawalId },
    select: { id: true, status: true, failureReason: true },
  });

  if (!current) {
    throw new Error(`WITHDRAWAL_NOT_FOUND:${withdrawalId}`);
  }

  const nextFailureReason =
    to === "FAILED"
      ? (failureReason ?? current.failureReason ?? "Withdrawal failed")
      : current.failureReason;

  const updated = await db.withdrawal.update({
    where: { id: withdrawalId },
    data: { status: to, failureReason: nextFailureReason },
  });

  await addWithdrawalEvent(db, withdrawalId, "STATUS_CHANGED", {
    from: current.status,
    to,
  });

  if (to === "FAILED") {
    await addWithdrawalEvent(db, withdrawalId, "FAILED", { reason: nextFailureReason });
  }

  return updated;
}
