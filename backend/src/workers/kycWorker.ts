// src/workers/kycWorker.ts
import type { ConnectionOptions } from "bullmq";
import { Job, Worker } from "bullmq";
import "../bootstrap/env.ts";

import { prisma } from "../db/prisma.js";
import { transitionKycStatus } from "../lib/kycTransitions.js";
import { getBullMqConnection } from "../queues/connection.js";
import type { ProviderRegistry } from "../providers/registry.js";

type KycJobData = { userId: string };

// Much simpler than conversionWorker/withdrawalWorker — a KycSubmission is a
// single upserted row with no sub-steps, so this is just: call the provider
// once, then transition straight to VERIFIED or REJECTED.
function createProcessor(providers: ProviderRegistry) {
  return async function processKyc(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { kycStatus: true },
    });

    if (!user) return;
    if (user.kycStatus === "VERIFIED" || user.kycStatus === "REJECTED") return;

    const res = await providers.kyc.ensureVerified({ userId });

    if (!res.ok) {
      await transitionKycStatus({
        db: prisma,
        userId,
        to: "REJECTED",
        rejectionReason: res.reason,
      });
      return;
    }

    await transitionKycStatus({ db: prisma, userId, to: "VERIFIED" });
  };
}

export function startKycWorker(
  providers: ProviderRegistry,
  connection: ConnectionOptions = getBullMqConnection(),
) {
  const processKyc = createProcessor(providers);

  const worker = new Worker<KycJobData>(
    "kyc",
    async (job: Job<KycJobData>) => {
      await processKyc(job.data.userId);
    },
    { connection, concurrency: 5 },
  );

  return worker;
}
