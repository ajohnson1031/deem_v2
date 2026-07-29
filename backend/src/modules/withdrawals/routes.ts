// src/modules/withdrawals/routes.ts
import type { Prisma } from "@prisma/client";
import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";

import { prisma } from "../../db/prisma.js";
import { newId } from "../../lib/ids.js";
import { MOCK_XRP_USD_RATE } from "../../lib/rates.js";
import { addWithdrawalEvent } from "../../lib/withdrawalTransitions.js";
import { xrpToDrops } from "../../lib/xrp.js";
import { withdrawalQueue } from "../../queues/withdrawalQueue.js";
import { bankDisplay } from "../bank/routes.js";
import {
  getWithdrawalDisplayStatus,
  netCentsAfterFee,
  usdCentsFromXrp,
  WITHDRAWAL_FEE_CENTS,
} from "./logic.js";

function normalizeEvent(e: any) {
  const base = { id: e.id, type: e.type, at: e.createdAt };

  if (e.type === "STATUS_CHANGED") {
    return { ...base, kind: "status", from: e.payload?.from ?? null, to: e.payload?.to ?? null };
  }

  if (e.type === "FAILED") {
    return { ...base, kind: "error", reason: e.payload?.reason ?? null };
  }

  return { ...base, kind: "misc", payload: e.payload ?? {} };
}

function toResponseShape(withdrawal: any, bank: { displayLabel: string; masked: string | null }) {
  const ui = getWithdrawalDisplayStatus(withdrawal.status, withdrawal.failureReason ?? null);

  return {
    id: withdrawal.id,
    status: withdrawal.status,
    ...ui,
    // Prisma Decimal serializes to a string by default — coerce to a plain
    // number so mobile doesn't need to guess at the wire shape.
    xrpAmount: Number(withdrawal.xrpAmount),
    fees: { cents: withdrawal.feeUsdCents, currency: "USD" },
    netAmount: { cents: withdrawal.netUsdCents, currency: "USD" },
    bankAccount: { id: withdrawal.bankAccountId, ...bank },
    failureReason: withdrawal.failureReason ?? null,
    createdAt: withdrawal.createdAt,
    updatedAt: withdrawal.updatedAt,
  };
}

export const withdrawalRoutes: FastifyPluginAsync = async (app) => {
  app.post("/", async (req: any, reply) => {
    const body = z
      .object({
        xrpAmount: z.number().positive(),
        bankAccountId: z.string(),
      })
      .parse(req.body);

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { kycStatus: true },
    });

    if (!user) {
      return reply.code(401).send({ error: "UNAUTHORIZED" });
    }

    // Unlike conversions/quotes, withdrawals have no dollar threshold —
    // any withdrawal requires verified identity.
    if (user.kycStatus !== "VERIFIED") {
      return reply.code(403).send({ error: "KYC_REQUIRED", kycStatus: user.kycStatus });
    }

    const bank = await prisma.bankAccount.findFirst({
      where: { id: body.bankAccountId, userId: req.user.id, status: "ACTIVE" },
      select: { id: true, provider: true, last4: true },
    });

    if (!bank) {
      return reply.code(404).send({ error: "BANK_ACCOUNT_NOT_FOUND" });
    }

    const requiredDrops = xrpToDrops(body.xrpAmount);
    const usdCents = usdCentsFromXrp(body.xrpAmount, MOCK_XRP_USD_RATE);
    const netCents = netCentsAfterFee(usdCents);

    const withdrawalId = newId();

    let withdrawal;

    try {
      withdrawal = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
        const wallet = await tx.wallet.findUnique({ where: { userId: req.user.id } });

        if (!wallet) {
          throw Object.assign(new Error("No wallet found"), { code: "INSUFFICIENT_BALANCE" });
        }

        // Guarded decrement — mirrors the gift-card balance guard in
        // conversions/routes.ts. applyLedgerEntry() itself has no
        // negative-balance protection, so it's enforced here instead.
        const decremented = await tx.wallet.updateMany({
          where: { id: wallet.id, xrpDrops: { gte: requiredDrops } },
          data: { xrpDrops: { decrement: requiredDrops } },
        });

        if (decremented.count !== 1) {
          throw Object.assign(new Error("Insufficient wallet balance"), {
            code: "INSUFFICIENT_BALANCE",
          });
        }

        const created = await tx.withdrawal.create({
          data: {
            id: withdrawalId,
            user: { connect: { id: req.user.id } },
            bankAccount: { connect: { id: bank.id } },
            xrpAmount: body.xrpAmount,
            feeUsdCents: WITHDRAWAL_FEE_CENTS,
            netUsdCents: netCents,
            status: "PENDING",
          },
        });

        await tx.ledgerEntry.create({
          data: {
            id: newId(),
            walletId: wallet.id,
            type: "DEBIT",
            refType: "MANUAL",
            refId: created.id,
            amountDrops: requiredDrops,
          },
        });

        return created;
      });
    } catch (e: any) {
      if (e?.code === "INSUFFICIENT_BALANCE") {
        return reply.code(409).send({ error: "INSUFFICIENT_BALANCE" });
      }

      throw e;
    }

    await addWithdrawalEvent(prisma, withdrawal.id, "STATUS_CHANGED", {
      from: null,
      to: "PENDING",
    });

    await withdrawalQueue.add(
      "process",
      { withdrawalId: withdrawal.id },
      {
        jobId: withdrawal.id,
        attempts: 10,
        backoff: { type: "exponential", delay: 1000 },
        removeOnComplete: 1000,
        removeOnFail: 1000,
      },
    );

    const { displayLabel, masked } = bankDisplay(bank.provider, bank.last4);
    const full = await prisma.withdrawal.findUnique({
      where: { id: withdrawal.id },
      include: { events: { orderBy: { createdAt: "asc" } } },
    });

    return reply.code(201).send({
      withdrawal: toResponseShape(full, { displayLabel, masked }),
      timeline: full!.events.map(normalizeEvent),
    });
  });

  app.get("/:id", async (req: any, reply) => {
    const params = z.object({ id: z.string() }).parse(req.params);

    const withdrawal = await prisma.withdrawal.findFirst({
      where: { id: params.id, userId: req.user.id },
      include: { events: { orderBy: { createdAt: "asc" } }, bankAccount: true },
    });

    if (!withdrawal) {
      return reply.code(404).send({ error: "NOT_FOUND" });
    }

    const { displayLabel, masked } = bankDisplay(
      withdrawal.bankAccount.provider,
      withdrawal.bankAccount.last4,
    );

    return reply.send({
      withdrawal: toResponseShape(withdrawal, { displayLabel, masked }),
      timeline: withdrawal.events.map(normalizeEvent),
    });
  });

  app.get("/", async (req: any, reply) => {
    const withdrawals = await prisma.withdrawal.findMany({
      where: { userId: req.user.id },
      include: { bankAccount: true },
      orderBy: { createdAt: "desc" },
    });

    return reply.send({
      items: withdrawals.map((w: any) => {
        const { displayLabel, masked } = bankDisplay(w.bankAccount.provider, w.bankAccount.last4);
        return toResponseShape(w, { displayLabel, masked });
      }),
    });
  });
};
