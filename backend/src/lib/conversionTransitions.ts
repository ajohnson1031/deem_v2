import type { Prisma, PrismaClient } from "@prisma/client";
import { ConversionStatus } from "@prisma/client";

import { assertValidConversionTransition, CONVERSION_STATUS } from "./conversionState.js";
import { newId } from "./ids.js";

type DbClient = PrismaClient | Prisma.TransactionClient;
type JsonPayload = Prisma.InputJsonObject;

type TransitionInput = {
  db: DbClient;
  conversionId: string;
  to: ConversionStatus;
  eventPayload?: JsonPayload;
  failureReason?: string | null;
};

export async function addConversionEvent(
  db: DbClient,
  conversionId: string,
  type: string,
  payload: JsonPayload = {},
) {
  return db.conversionEvent.create({
    data: {
      id: newId(),
      conversionId,
      type,
      payload,
    },
  });
}

export async function transitionConversionStatus({
  db,
  conversionId,
  to,
  eventPayload,
  failureReason,
}: TransitionInput) {
  const current = await db.conversion.findUnique({
    where: { id: conversionId },
    select: {
      id: true,
      status: true,
      failureReason: true,
    },
  });

  if (!current) {
    throw new Error(`CONVERSION_NOT_FOUND:${conversionId}`);
  }

  assertValidConversionTransition(current.status, to);

  const nextFailureReason =
    to === CONVERSION_STATUS.FAILED
      ? (failureReason ?? current.failureReason ?? "Conversion failed")
      : current.failureReason;

  const updated = await db.conversion.update({
    where: { id: conversionId },
    data: {
      status: to,
      failureReason: nextFailureReason,
    },
  });

  await addConversionEvent(db, conversionId, "STATUS_CHANGED", {
    from: current.status,
    to,
    ...(eventPayload ?? {}),
  });

  if (to === CONVERSION_STATUS.FAILED) {
    await addConversionEvent(db, conversionId, "FAILED", {
      reason: nextFailureReason,
      ...(eventPayload ?? {}),
    });
  }

  return updated;
}
