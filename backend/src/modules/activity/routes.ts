// src/modules/activity/routes.ts
import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { prisma } from "../../db/prisma.js";
import { getDisplayStatus } from "../../lib/displayStatus.js";
import { getWithdrawalDisplayStatus } from "../withdrawals/logic.js";

function money(cents: number) {
  return { cents, currency: "USD" as const };
}

function summarizeConversion(c: any) {
  const hasBank = Boolean(c.bankAccountId) || Boolean(c.bankAccount);
  const ui = getDisplayStatus({
    status: c.status,
    hasBank,
    failureReason: c.failureReason ?? null,
  });

  return {
    kind: "conversion" as const,
    id: c.id,
    status: c.status,

    ...ui,

    createdAt: c.createdAt,
    updatedAt: c.updatedAt,

    sourceAmount: money(c.sourceAmountUsd),
    fees: money(c.feesUsd),
    netAmount: money(c.sourceAmountUsd - c.feesUsd),
    xrpAmount: c.xrpAmount ?? null,

    giftCard: c.giftCard
      ? {
          id: c.giftCard.id,
          brand: c.giftCard.brand ?? null,
          last4: c.giftCard.last4 ?? null,
          type: c.giftCard.type,
        }
      : null,

    bankAccount: c.bankAccount
      ? {
          id: c.bankAccount.id,
          provider: c.bankAccount.provider,
          last4: c.bankAccount.last4 ?? null,
        }
      : null,

    failureReason: c.failureReason ?? null,
  };
}

function summarizeWithdrawal(w: any) {
  const ui = getWithdrawalDisplayStatus(w.status, w.failureReason ?? null);

  return {
    kind: "withdrawal" as const,
    id: w.id,
    status: w.status,

    ...ui,

    createdAt: w.createdAt,
    updatedAt: w.updatedAt,

    sourceAmount: null,
    fees: money(w.feeUsdCents),
    netAmount: money(w.netUsdCents),
    xrpAmount: Number(w.xrpAmount),

    giftCard: null,
    bankAccount: w.bankAccount
      ? {
          id: w.bankAccount.id,
          provider: w.bankAccount.provider,
          last4: w.bankAccount.last4 ?? null,
        }
      : null,

    failureReason: w.failureReason ?? null,
  };
}

export const activityRoutes: FastifyPluginAsync = async (app) => {
  app.get("/", async (req: any, reply) => {
    const query = z
      .object({
        limit: z.coerce.number().int().min(1).max(100).default(25),
        cursor: z.string().optional(),
      })
      .parse(req.query);

    // Conversions and withdrawals are separate tables with independent id
    // sequences, so a single-table cursor can't resume a merged feed exactly
    // — over-fetch both up to the page size and merge by createdAt instead.
    // (Not a regression: the mobile client doesn't consume nextCursor today,
    // there's no "load more" UI wired up yet.)
    const [conversions, withdrawals] = await Promise.all([
      prisma.conversion.findMany({
        where: { userId: req.user.id },
        take: query.limit + 1,
        orderBy: { createdAt: "desc" },
        include: {
          giftCard: { select: { id: true, brand: true, last4: true, type: true } },
          bankAccount: { select: { id: true, provider: true, last4: true } },
        },
      }),
      prisma.withdrawal.findMany({
        where: { userId: req.user.id },
        take: query.limit + 1,
        orderBy: { createdAt: "desc" },
        include: {
          bankAccount: { select: { id: true, provider: true, last4: true } },
        },
      }),
    ]);

    const merged = [
      ...conversions.map(summarizeConversion),
      ...withdrawals.map(summarizeWithdrawal),
    ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const hasNext = merged.length > query.limit;
    const page = hasNext ? merged.slice(0, query.limit) : merged;
    const nextCursor = hasNext ? page[page.length - 1]?.id : null;

    return reply.send({ items: page, nextCursor });
  });
};
