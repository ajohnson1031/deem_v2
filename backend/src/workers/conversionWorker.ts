// src/workers/conversionWorker.ts
import type { Prisma } from "@prisma/client";
import type { ConnectionOptions } from "bullmq";
import { Job, Worker } from "bullmq";
import "../bootstrap/env.ts";

import { prisma } from "../db/prisma.js";
import {
  CONVERSION_STATUS,
  isTerminalConversionStatus,
  resolveConversionRefundTarget,
} from "../lib/conversionState.js";
import { addConversionEvent, transitionConversionStatus } from "../lib/conversionTransitions.js";
import { getBullMqConnection } from "../queues/connection.js";

import { applyLedgerEntry, getOrCreateWallet } from "../lib/wallet.js";
import { xrpToDrops } from "../lib/xrp.js";

import { providerCallPayload } from "../providers/types.js";
import type { ProviderRegistry } from "../providers/registry.js";

type ConversionJobData = { conversionId: string };

type MutableJsonObject = {
  [key: string]: Prisma.InputJsonValue | null;
};

function cleanPayload(payload: Prisma.InputJsonObject = {}): Prisma.InputJsonObject {
  const cleaned: MutableJsonObject = {};

  for (const [key, value] of Object.entries(payload)) {
    if (value !== undefined) {
      cleaned[key] = value;
    }
  }

  return cleaned as Prisma.InputJsonObject;
}

async function addEvent(conversionId: string, type: string, payload: Prisma.InputJsonObject = {}) {
  await addConversionEvent(prisma, conversionId, type, cleanPayload(payload));
}

async function markStepDone(
  conversionId: string,
  step: string,
  payload: Prisma.InputJsonObject = {},
) {
  const type = `STEP_DONE_${step}`;

  if (await hasEvent(conversionId, type)) return;

  await addEvent(conversionId, type, payload);
}

async function hasEvent(conversionId: string, type: string) {
  const found = await prisma.conversionEvent.findFirst({
    where: { conversionId, type },
    select: { id: true },
  });

  return Boolean(found);
}

async function transition(
  conversionId: string,
  to: Parameters<typeof transitionConversionStatus>[0]["to"],
) {
  await transitionConversionStatus({
    db: prisma,
    conversionId,
    to,
  });
}

async function refundOnFailure(c: {
  id: string;
  userId: string;
  giftCardId: string;
  sourceAmountUsd: number;
  xrpAmount: unknown;
}) {
  const target = resolveConversionRefundTarget({
    xrpSold: await hasEvent(c.id, "STEP_DONE_XRP_SELL"),
    xrpBought: await hasEvent(c.id, "STEP_DONE_XRP_BUY"),
  });

  if (target === "none") return;

  if (target === "wallet") {
    if (c.xrpAmount == null) return;

    const wallet = await getOrCreateWallet(prisma, c.userId);
    const drops = xrpToDrops(c.xrpAmount as any);

    const result = await applyLedgerEntry({
      prisma,
      walletId: wallet.id,
      type: "CREDIT",
      refType: "CONVERSION",
      refId: `${c.id}:refund`,
      amountDrops: drops,
    });

    if (result.applied) {
      await addEvent(c.id, "LEDGER", { op: "CREDIT", drops: drops.toString(), reason: "refund" });
    }

    return;
  }

  if (await hasEvent(c.id, "STEP_DONE_REFUND_GIFT_CARD")) return;

  await prisma.giftCard.update({
    where: { id: c.giftCardId },
    data: { balanceCents: { increment: c.sourceAmountUsd } },
  });

  await markStepDone(c.id, "REFUND_GIFT_CARD", { amountCents: c.sourceAmountUsd });
}

async function fail(
  c: {
    id: string;
    userId: string;
    giftCardId: string;
    sourceAmountUsd: number;
    xrpAmount: unknown;
  },
  reason: string,
) {
  await refundOnFailure(c);
  await transitionConversionStatus({
    db: prisma,
    conversionId: c.id,
    to: CONVERSION_STATUS.FAILED,
    failureReason: reason,
  });
}

function createProcessor(providers: ProviderRegistry) {
  return async function processConversion(conversionId: string) {
    const c = await prisma.conversion.findUnique({
      where: { id: conversionId },
      select: {
        id: true,
        userId: true,
        status: true,
        bankAccountId: true,
        xrpAmount: true,
        giftCardId: true,
        sourceAmountUsd: true,
      },
    });

    if (!c) return;
    if (isTerminalConversionStatus(c.status)) return;

    // KYC gating
    if (!(await hasEvent(conversionId, "STEP_DONE_KYC"))) {
      const kyc = await providers.kyc.ensureVerified({ userId: c.userId });

      if (!kyc.ok) {
        return fail(c, `KYC_${kyc.reason}`);
      }

      await markStepDone(conversionId, "KYC");
    }

    switch (c.status) {
      case CONVERSION_STATUS.USER_CONFIRMED: {
        await transition(conversionId, CONVERSION_STATUS.VALUE_CAPTURE_PENDING);
        return processConversion(conversionId);
      }

      case CONVERSION_STATUS.VALUE_CAPTURE_PENDING: {
        if (!(await hasEvent(conversionId, "STEP_DONE_VALUE_CAPTURE"))) {
          const res = await providers.giftCard.captureValue({ conversionId });

          await addEvent(
            conversionId,
            "PROVIDER_CALL",
            providerCallPayload({
              provider: "giftcard",
              op: "capture_value",
              result: res,
            }),
          );

          if (!res.ok) {
            return fail(c, "VALUE_CAPTURE_FAILED");
          }

          await markStepDone(conversionId, "VALUE_CAPTURE", {
            providerRef: res.providerRef,
          });
        }

        await transition(conversionId, CONVERSION_STATUS.VALUE_CAPTURED);
        return processConversion(conversionId);
      }

      case CONVERSION_STATUS.VALUE_CAPTURED: {
        await transition(conversionId, CONVERSION_STATUS.XRP_PURCHASE_PENDING);
        return processConversion(conversionId);
      }

      case CONVERSION_STATUS.XRP_PURCHASE_PENDING: {
        if (!(await hasEvent(conversionId, "STEP_DONE_XRP_BUY"))) {
          const res = await providers.crypto.buyXrp({ conversionId });

          await addEvent(
            conversionId,
            "PROVIDER_CALL",
            providerCallPayload({
              provider: "crypto",
              op: "buy_xrp",
              result: res,
            }),
          );

          if (!res.ok) {
            return fail(c, "XRP_PURCHASE_FAILED");
          }

          const data: { xrpAmount?: unknown } = {};

          if (res.xrpAmount != null) {
            data.xrpAmount = res.xrpAmount;
          }

          if (Object.keys(data).length) {
            await prisma.conversion.update({
              where: { id: conversionId },
              data,
            });
          }

          const wallet = await getOrCreateWallet(prisma, c.userId);
          const xrpAmountForLedger = res.xrpAmount ?? c.xrpAmount;

          if (xrpAmountForLedger != null) {
            const drops = xrpToDrops(xrpAmountForLedger);

            await applyLedgerEntry({
              prisma,
              walletId: wallet.id,
              type: "CREDIT",
              refType: "CONVERSION",
              refId: conversionId,
              amountDrops: drops,
            });

            await addEvent(conversionId, "LEDGER", {
              op: "CREDIT",
              drops: drops.toString(),
            });
          }

          await markStepDone(conversionId, "XRP_BUY", {
            providerRef: res.providerRef,
          });
        }

        await transition(conversionId, CONVERSION_STATUS.XRP_PURCHASED);
        return processConversion(conversionId);
      }

      case CONVERSION_STATUS.XRP_PURCHASED: {
        await transition(conversionId, CONVERSION_STATUS.OFFRAMP_PENDING);
        return processConversion(conversionId);
      }

      case CONVERSION_STATUS.OFFRAMP_PENDING: {
        if (!(await hasEvent(conversionId, "STEP_DONE_XRP_SELL"))) {
          const res = await providers.crypto.sellXrp({ conversionId });

          await addEvent(
            conversionId,
            "PROVIDER_CALL",
            providerCallPayload({
              provider: "crypto",
              op: "sell_xrp",
              result: res,
            }),
          );

          if (!res.ok) {
            return fail(c, "OFFRAMP_FAILED");
          }

          const wallet = await getOrCreateWallet(prisma, c.userId);

          if (c.xrpAmount != null) {
            const drops = xrpToDrops(c.xrpAmount);

            await applyLedgerEntry({
              prisma,
              walletId: wallet.id,
              type: "DEBIT",
              refType: "CONVERSION",
              refId: conversionId,
              amountDrops: drops,
            });

            await addEvent(conversionId, "LEDGER", {
              op: "DEBIT",
              drops: drops.toString(),
            });
          }

          await markStepDone(conversionId, "XRP_SELL", {
            providerRef: res.providerRef,
          });
        }

        await transition(conversionId, CONVERSION_STATUS.PAYOUT_PENDING);
        return processConversion(conversionId);
      }

      case CONVERSION_STATUS.PAYOUT_PENDING: {
        if (!c.bankAccountId) {
          if (!(await hasEvent(conversionId, "WAITING_FOR_BANK"))) {
            await addEvent(conversionId, "WAITING_FOR_BANK", {
              msg: "Attach a bank account to cash out.",
            });
          }

          return;
        }

        if (!(await hasEvent(conversionId, "STEP_DONE_PAYOUT"))) {
          const res = await providers.payout.payoutAch({ conversionId });

          await addEvent(
            conversionId,
            "PROVIDER_CALL",
            providerCallPayload({
              provider: "payout",
              op: "ach_payout",
              result: res,
            }),
          );

          if (!res.ok) {
            return fail(c, "PAYOUT_FAILED");
          }

          await markStepDone(conversionId, "PAYOUT", {
            providerRef: res.providerRef,
          });
        }

        await transition(conversionId, CONVERSION_STATUS.COMPLETED);
        return;
      }

      default: {
        await addEvent(conversionId, "WARN", {
          msg: "Unhandled status",
          status: c.status,
        });

        return;
      }
    }
  };
}

export function startConversionWorker(
  providers: ProviderRegistry,
  connection: ConnectionOptions = getBullMqConnection(),
) {
  const processConversion = createProcessor(providers);

  const worker = new Worker<ConversionJobData>(
    "conversion",
    async (job: Job<ConversionJobData>) => {
      await processConversion(job.data.conversionId);
    },
    { connection, concurrency: 5 },
  );

  worker.on("failed", async (job, err) => {
    if (!job) return;

    await addEvent(job.data.conversionId, "JOB_FAILED", {
      error: err.message,
    });
  });

  worker.on("completed", async (job) => {
    if (!job) return;

    await addEvent(job.data.conversionId, "JOB_COMPLETED", {
      jobId: job.id,
    });
  });

  return worker;
}
