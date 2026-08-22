// src/workers/withdrawalWorker.ts
import type { Prisma } from "@prisma/client";
import type { ConnectionOptions } from "bullmq";
import { Job, Worker } from "bullmq";
import "../bootstrap/env.ts";

import { prisma } from "../db/prisma.js";
import { addWithdrawalEvent, transitionWithdrawalStatus } from "../lib/withdrawalTransitions.js";
import { getBullMqConnection } from "../queues/connection.js";
import { applyLedgerEntry, getOrCreateWallet } from "../lib/wallet.js";
import { xrpToDrops } from "../lib/xrp.js";
import { providerCallPayload } from "../providers/types.js";
import type { ProviderRegistry } from "../providers/registry.js";

type WithdrawalJobData = { withdrawalId: string };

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

// Much smaller than conversionWorker's state machine: the XRP is already
// debited from the wallet at creation time (in withdrawals/routes.ts), so
// there's no value-capture/XRP-purchase step here — just submit the payout
// and record the outcome. A failed payout credits the debited XRP back to
// the wallet (see refundWithdrawal below) so a failed submission never
// leaves the user's balance permanently short.
function createProcessor(providers: ProviderRegistry) {
  return async function processWithdrawal(withdrawalId: string) {
    const w = await prisma.withdrawal.findUnique({
      where: { id: withdrawalId },
      select: { id: true, status: true, userId: true, xrpAmount: true },
    });

    if (!w) return;
    if (w.status === "COMPLETED" || w.status === "FAILED") return;

    if (w.status === "PENDING") {
      await transitionWithdrawalStatus({ db: prisma, withdrawalId, to: "PROCESSING" });
    }

    const res = await providers.payout.payoutBank({ withdrawalId });

    await addWithdrawalEvent(
      prisma,
      withdrawalId,
      "PROVIDER_CALL",
      cleanPayload(providerCallPayload({ provider: "payout", op: "ach_payout", result: res })),
    );

    if (!res.ok) {
      const wallet = await getOrCreateWallet(prisma, w.userId);
      const drops = xrpToDrops(w.xrpAmount as any);

      // Same refType+refId as the original DEBIT in withdrawals/routes.ts,
      // just the opposite ledger entry type — that keeps the unique
      // (walletId, refType, refId, type) constraint as the idempotency
      // guard, same as everywhere else this pattern is used.
      const result = await applyLedgerEntry({
        prisma,
        walletId: wallet.id,
        type: "CREDIT",
        refType: "MANUAL",
        refId: withdrawalId,
        amountDrops: drops,
      });

      if (result.applied) {
        await addWithdrawalEvent(prisma, withdrawalId, "LEDGER", {
          op: "CREDIT",
          drops: drops.toString(),
          reason: "refund",
        });
      }

      await transitionWithdrawalStatus({
        db: prisma,
        withdrawalId,
        to: "FAILED",
        failureReason: "PAYOUT_FAILED",
      });
      return;
    }

    await prisma.withdrawal.update({
      where: { id: withdrawalId },
      data: { providerRef: res.providerRef },
    });

    await transitionWithdrawalStatus({ db: prisma, withdrawalId, to: "COMPLETED" });
  };
}

export function startWithdrawalWorker(
  providers: ProviderRegistry,
  connection: ConnectionOptions = getBullMqConnection(),
) {
  const processWithdrawal = createProcessor(providers);

  const worker = new Worker<WithdrawalJobData>(
    "withdrawal",
    async (job: Job<WithdrawalJobData>) => {
      await processWithdrawal(job.data.withdrawalId);
    },
    { connection, concurrency: 5 },
  );

  worker.on("failed", async (job, err) => {
    if (!job) return;

    await addWithdrawalEvent(prisma, job.data.withdrawalId, "JOB_FAILED", {
      error: err.message,
    });
  });

  worker.on("completed", async (job) => {
    if (!job) return;

    await addWithdrawalEvent(prisma, job.data.withdrawalId, "JOB_COMPLETED", {
      jobId: job.id,
    });
  });

  return worker;
}
