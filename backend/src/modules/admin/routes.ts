// src/modules/admin/routes.ts
import { Queue } from "bullmq";
import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";

import { prisma } from "../../db/prisma.js";
import { requireAdmin } from "../../lib/admin.js";
import { getDisplayStatus } from "../../lib/displayStatus.js";
import { newId } from "../../lib/ids.js";
import { RELIABILITY, WATCHED_STATUSES } from "../../policy/reliability.js";
import { getBullMqConnection } from "../../queues/connection.js";
import { conversionQueue } from "../../queues/conversionQueue.js";

function minutesAgo(n: number) {
  return new Date(Date.now() - n * 60 * 1000);
}

async function addEvent(conversionId: string, type: string, payload: any) {
  await prisma.conversionEvent.create({
    data: { id: newId(), conversionId, type, payload },
  });
}

type AdminEventCategory =
  | "status"
  | "provider"
  | "ledger"
  | "action"
  | "admin"
  | "error"
  | "job"
  | "step"
  | "misc";

function eventCategory(type: string): AdminEventCategory {
  if (type === "STATUS_CHANGED") return "status";
  if (type === "PROVIDER_CALL") return "provider";
  if (type === "LEDGER") return "ledger";
  if (type === "WAITING_FOR_BANK" || type === "BANK_ATTACHED") return "action";
  if (type.startsWith("ADMIN_")) return "admin";
  if (type === "FAILED" || type === "JOB_FAILED") return "error";
  if (type === "JOB_COMPLETED") return "job";
  if (type.startsWith("STEP_DONE_")) return "step";

  return "misc";
}

function normalizeAdminEvent(e: any) {
  const payload = e.payload ?? {};
  const category = eventCategory(String(e.type));

  return {
    id: e.id,
    type: e.type,
    category,
    payload,
    createdAt: e.createdAt,
    provider: payload.provider ?? null,
    op: payload.op ?? null,
    result: payload.result ?? null,
    reason: payload.reason ?? payload.error ?? payload.message ?? payload.msg ?? null,
    providerRef: payload.providerRef ?? null,
    amountCents: payload.amountCents ?? null,
  };
}

function toAdminConversionDetail(conversion: any) {
  const ui = getDisplayStatus({
    status: conversion.status,
    hasBank: Boolean(conversion.bankAccountId),
    failureReason: conversion.failureReason ?? null,
  });

  return {
    id: conversion.id,
    userId: conversion.userId,
    giftCardId: conversion.giftCardId,
    bankAccountId: conversion.bankAccountId,
    quoteId: conversion.quoteId,
    status: conversion.status,
    failureReason: conversion.failureReason ?? null,
    createdAt: conversion.createdAt,
    updatedAt: conversion.updatedAt,
    sourceAmount: { cents: conversion.sourceAmountUsd, currency: "USD" },
    fees: { cents: conversion.feesUsd, currency: "USD" },
    netAmount: {
      cents: conversion.sourceAmountUsd - conversion.feesUsd,
      currency: "USD",
    },
    xrpAmount: conversion.xrpAmount ?? null,
    ui,
    user: conversion.user
      ? {
          id: conversion.user.id,
          email: conversion.user.email ?? null,
          phone: conversion.user.phone ?? null,
          kycStatus: conversion.user.kycStatus,
        }
      : null,
    giftCard: conversion.giftCard
      ? {
          id: conversion.giftCard.id,
          type: conversion.giftCard.type,
          brand: conversion.giftCard.brand ?? null,
          last4: conversion.giftCard.last4 ?? null,
          status: conversion.giftCard.status,
        }
      : null,
    bankAccount: conversion.bankAccount
      ? {
          id: conversion.bankAccount.id,
          provider: conversion.bankAccount.provider,
          last4: conversion.bankAccount.last4 ?? null,
        }
      : null,
    quote: conversion.quote
      ? {
          id: conversion.quote.id,
          balanceUsd: conversion.quote.balanceUsd,
          xrpEstimate: conversion.quote.xrpEstimate,
          expiresAt: conversion.quote.expiresAt,
        }
      : null,
    events: conversion.events.map(normalizeAdminEvent),
  };
}

// Queue registry (so we can query stats by name)
const connection = getBullMqConnection();
const queues = {
  conversion: conversionQueue,
  watchdog: new Queue("watchdog", { connection }),
} as const;

type QueueName = keyof typeof queues;

async function getQueueStats(q: Queue) {
  const counts = await q.getJobCounts(
    "active",
    "waiting",
    "delayed",
    "completed",
    "failed",
    "paused",
  );
  return counts;
}

export const adminRoutes: FastifyPluginAsync = async (app) => {
  // ---- existing: set KYC ----
  app.post("/users/:id/kyc", async (req, reply) => {
    await requireAdmin(req, reply);
    if (reply.sent) return;

    const params = z.object({ id: z.string() }).parse(req.params);
    const body = z
      .object({
        kycStatus: z.enum(["NOT_STARTED", "PENDING", "VERIFIED", "REJECTED"]),
      })
      .parse(req.body);

    const user = await prisma.user.update({
      where: { id: params.id },
      data: { kycStatus: body.kycStatus as any },
      select: { id: true, kycStatus: true },
    });

    return reply.send({ user });
  });

  // ---- admin conversion detail ----
  app.get("/conversions/:id", async (req, reply) => {
    await requireAdmin(req, reply);
    if (reply.sent) return;

    const params = z.object({ id: z.string() }).parse(req.params);

    const conversion = await prisma.conversion.findUnique({
      where: { id: params.id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            phone: true,
            kycStatus: true,
          },
        },
        giftCard: {
          select: {
            id: true,
            type: true,
            brand: true,
            last4: true,
            status: true,
          },
        },
        bankAccount: {
          select: {
            id: true,
            provider: true,
            last4: true,
          },
        },
        quote: {
          select: {
            id: true,
            balanceUsd: true,
            xrpEstimate: true,
            expiresAt: true,
          },
        },
        events: {
          orderBy: { createdAt: "asc" },
          select: {
            id: true,
            type: true,
            payload: true,
            createdAt: true,
          },
        },
      },
    });

    if (!conversion) {
      return reply.code(404).send({ error: "NOT_FOUND" });
    }

    return reply.send({ conversion: toAdminConversionDetail(conversion) });
  });

  // ---- NEW: admin reconciliation event log ----
  app.get("/conversions/:id/events", async (req, reply) => {
    await requireAdmin(req, reply);
    if (reply.sent) return;

    const params = z.object({ id: z.string() }).parse(req.params);
    const query = z
      .object({
        category: z
          .enum([
            "status",
            "provider",
            "ledger",
            "action",
            "admin",
            "error",
            "job",
            "step",
            "misc",
            "all",
          ])
          .default("all"),
        limit: z.coerce.number().int().min(1).max(500).default(200),
      })
      .parse(req.query);

    const conversion = await prisma.conversion.findUnique({
      where: { id: params.id },
      select: { id: true, status: true, failureReason: true },
    });

    if (!conversion) {
      return reply.code(404).send({ error: "NOT_FOUND" });
    }

    const events = await prisma.conversionEvent.findMany({
      where: { conversionId: conversion.id },
      orderBy: { createdAt: "asc" },
      take: query.limit,
      select: {
        id: true,
        type: true,
        payload: true,
        createdAt: true,
      },
    });

    const normalized = events.map(normalizeAdminEvent);
    const filtered =
      query.category === "all"
        ? normalized
        : normalized.filter((event) => event.category === query.category);

    const summary = filtered.reduce<Record<string, number>>((acc, event) => {
      acc[event.category] = (acc[event.category] ?? 0) + 1;
      return acc;
    }, {});

    return reply.send({
      conversion: {
        id: conversion.id,
        status: conversion.status,
        failureReason: conversion.failureReason ?? null,
      },
      category: query.category,
      summary,
      items: filtered,
    });
  });

  // ---- existing: list stuck conversions ----
  app.get("/conversions/stuck", async (req, reply) => {
    await requireAdmin(req, reply);
    if (reply.sent) return;

    const query = z
      .object({ limit: z.coerce.number().int().min(1).max(200).default(50) })
      .parse(req.query);

    const ors = WATCHED_STATUSES.map((status) => ({
      status: status as any,
      updatedAt: { lt: minutesAgo(RELIABILITY.stuckMinutes[status]) },
    }));

    const stuck = await prisma.conversion.findMany({
      where: {
        OR: ors as any,
        NOT: { status: { in: ["COMPLETED", "FAILED", "CANCELED"] as any } },
      },
      orderBy: { updatedAt: "asc" },
      take: query.limit,
      select: {
        id: true,
        userId: true,
        status: true,
        updatedAt: true,
        createdAt: true,
        failureReason: true,
        bankAccountId: true,
      },
    });

    return reply.send({ items: stuck });
  });

  // ---- existing: admin requeue conversion ----
  app.post("/conversions/:id/requeue", async (req, reply) => {
    await requireAdmin(req, reply);
    if (reply.sent) return;

    const params = z.object({ id: z.string() }).parse(req.params);

    const conversion = await prisma.conversion.findUnique({ where: { id: params.id } });
    if (!conversion) return reply.code(404).send({ error: "NOT_FOUND" });

    await addEvent(conversion.id, "ADMIN_REQUEUE", { by: "admin" });

    await conversionQueue.add(
      "process",
      { conversionId: conversion.id },
      {
        jobId: `${conversion.id}:admin:${Date.now()}`,
        attempts: 10,
        backoff: { type: "exponential", delay: 1000 },
        removeOnComplete: 1000,
        removeOnFail: 1000,
      },
    );

    return reply.send({ ok: true, conversionId: conversion.id });
  });

  // ---- existing: admin force-fail conversion ----
  app.post("/conversions/:id/fail", async (req, reply) => {
    await requireAdmin(req, reply);
    if (reply.sent) return;

    const params = z.object({ id: z.string() }).parse(req.params);
    const body = z
      .object({ reason: z.string().min(3).default("ADMIN_FORCE_FAIL") })
      .parse(req.body ?? {});

    const conversion = await prisma.conversion.findUnique({ where: { id: params.id } });
    if (!conversion) return reply.code(404).send({ error: "NOT_FOUND" });

    await prisma.conversion.update({
      where: { id: conversion.id },
      data: { status: "FAILED", failureReason: body.reason },
    });

    await addEvent(conversion.id, "FAILED", { reason: body.reason });

    return reply.send({ ok: true, conversionId: conversion.id });
  });

  app.get("/queues", async (req, reply) => {
    await requireAdmin(req, reply);
    if (reply.sent) return;

    const [conversionCounts, watchdogCounts] = await Promise.all([
      getQueueStats(queues.conversion),
      getQueueStats(queues.watchdog),
    ]);

    return reply.send({
      queues: {
        conversion: conversionCounts,
        watchdog: watchdogCounts,
      },
    });
  });

  app.get("/queues/:name/jobs", async (req, reply) => {
    await requireAdmin(req, reply);
    if (reply.sent) return;

    const params = z.object({ name: z.enum(["conversion", "watchdog"]) }).parse(req.params);
    const query = z
      .object({
        state: z
          .enum(["active", "waiting", "delayed", "completed", "failed", "paused"])
          .default("failed"),
        limit: z.coerce.number().int().min(1).max(200).default(20),
      })
      .parse(req.query);

    const q: Queue = queues[params.name as QueueName];

    const jobs = await q.getJobs([query.state], 0, query.limit - 1, true);

    return reply.send({
      queue: params.name,
      state: query.state,
      items: jobs.map((j) => ({
        id: j.id,
        name: j.name,
        data: j.data,
        opts: j.opts,
        attemptsMade: j.attemptsMade,
        failedReason: (j as any).failedReason ?? null,
        processedOn: j.processedOn ?? null,
        finishedOn: j.finishedOn ?? null,
        timestamp: j.timestamp ?? null,
      })),
    });
  });

  app.post("/queues/:name/retry-failed", async (req, reply) => {
    await requireAdmin(req, reply);
    if (reply.sent) return;

    const params = z.object({ name: z.enum(["conversion", "watchdog"]) }).parse(req.params);
    const q: Queue = queues[params.name as QueueName];

    const failed = await q.getJobs(["failed"], 0, 500, true);
    let retried = 0;

    for (const job of failed) {
      try {
        await job.retry();
        retried += 1;
      } catch {
        // ignore per-job errors; report aggregate
      }
    }

    return reply.send({ ok: true, queue: params.name, retried });
  });
};
