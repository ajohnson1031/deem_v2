// src/modules/bank/routes.ts
import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";

import { prisma } from "../../db/prisma.js";
import { newId } from "../../lib/ids.js";

const SELECT_FIELDS = {
  id: true,
  provider: true,
  providerRef: true,
  last4: true,
  isPrimary: true,
  status: true,
  createdAt: true,
} as const;

// Rotating mock institutions so each successive mock link looks like a
// distinct bank, instead of every link producing an identical record —
// makes it possible to actually exercise multi-account / primary-account UI.
const MOCK_INSTITUTIONS = [
  { provider: "Chase", last4: "4321" },
  { provider: "Wells Fargo", last4: "9876" },
  { provider: "Bank of America", last4: "1111" },
  { provider: "Capital One", last4: "2468" },
];

export function bankDisplay(provider: string, last4: string | null | undefined) {
  const masked = last4 ? `•••• ${last4}` : null;
  const displayLabel = last4 ? `${provider} ${masked}` : `${provider} bank`;
  return { displayLabel, masked };
}

export const bankRoutes: FastifyPluginAsync = async (app) => {
  /**
   * Start bank linking (mock).
   * Response: { provider, linkToken, expiresInSeconds }
   */
  app.post("/link/start", async (req: any, reply) => {
    const body = z
      .object({
        provider: z.string().default("mock"),
      })
      .parse(req.body ?? {});

    return reply.send({
      provider: body.provider,
      linkToken: `mock_link_${req.user.id}_${Date.now()}`,
      expiresInSeconds: 30 * 60,
    });
  });

  /**
   * Complete bank linking (mock).
   * Response: { bankAccount }
   */
  app.post("/link/complete", async (req: any, reply) => {
    const body = z
      .object({
        provider: z.string().optional(),
        providerRef: z.string().optional(),
        last4: z.string().min(4).max(4).optional(),
      })
      .parse(req.body);

    const existingCount = await prisma.bankAccount.count({ where: { userId: req.user.id } });
    const mockInstitution = MOCK_INSTITUTIONS[existingCount % MOCK_INSTITUTIONS.length];

    const provider = body.provider ?? mockInstitution.provider;
    const last4 = body.last4 ?? mockInstitution.last4;

    const activeCount = await prisma.bankAccount.count({
      where: { userId: req.user.id, status: "ACTIVE" },
    });

    const bank = await prisma.bankAccount.create({
      data: {
        id: newId(),
        provider,
        providerRef: body.providerRef ?? `mock_bank_${req.user.id}_${Date.now()}`,
        last4,
        // The very first active account a user links becomes primary
        // automatically; later links stay non-primary until explicitly set.
        isPrimary: activeCount === 0,
        user: { connect: { id: req.user.id } },
      },
      select: SELECT_FIELDS,
    });

    const { displayLabel, masked } = bankDisplay(bank.provider, bank.last4);

    return reply.send({
      bankAccount: {
        ...bank,
        displayLabel,
        masked,
      },
    });
  });

  /**
   * List linked bank accounts for UI selection.
   * Response: { accounts }
   */
  app.get("/accounts", async (req: any, reply) => {
    const rows = await prisma.bankAccount.findMany({
      where: { userId: req.user.id, status: "ACTIVE" },
      orderBy: [{ isPrimary: "desc" }, { createdAt: "desc" }],
      select: SELECT_FIELDS,
    });

    const accounts = rows.map((a) => {
      const { displayLabel, masked } = bankDisplay(a.provider, a.last4);
      return { ...a, displayLabel, masked };
    });

    return reply.send({ accounts });
  });

  /**
   * Set a bank account as the user's primary payout account. Clears the
   * flag from any other account first so exactly one stays primary.
   * Response: { bankAccount }
   */
  app.post("/accounts/:id/primary", async (req: any, reply) => {
    const params = z.object({ id: z.string() }).parse(req.params);

    const existing = await prisma.bankAccount.findUnique({ where: { id: params.id } });

    if (!existing || existing.userId !== req.user.id || existing.status !== "ACTIVE") {
      return reply.status(404).send({ error: "Bank account not found" });
    }

    await prisma.$transaction([
      prisma.bankAccount.updateMany({
        where: { userId: req.user.id, isPrimary: true },
        data: { isPrimary: false },
      }),
      prisma.bankAccount.update({
        where: { id: params.id },
        data: { isPrimary: true },
      }),
    ]);

    const bank = await prisma.bankAccount.findUniqueOrThrow({
      where: { id: params.id },
      select: SELECT_FIELDS,
    });

    const { displayLabel, masked } = bankDisplay(bank.provider, bank.last4);

    return reply.send({ bankAccount: { ...bank, displayLabel, masked } });
  });

  /**
   * Unlink a bank account (soft-disable, not a hard delete — preserves
   * history for any past conversions/payouts that reference it). If the
   * unlinked account was primary, the next-oldest active account is
   * automatically promoted so the user always has a primary set (as long
   * as they have at least one linked account left).
   * Response: { bankAccount }
   */
  app.post("/accounts/:id/unlink", async (req: any, reply) => {
    const params = z.object({ id: z.string() }).parse(req.params);

    const existing = await prisma.bankAccount.findUnique({ where: { id: params.id } });

    if (!existing || existing.userId !== req.user.id) {
      return reply.status(404).send({ error: "Bank account not found" });
    }

    const bank = await prisma.bankAccount.update({
      where: { id: params.id },
      data: { status: "DISABLED", isPrimary: false },
      select: SELECT_FIELDS,
    });

    if (existing.isPrimary) {
      const next = await prisma.bankAccount.findFirst({
        where: { userId: req.user.id, status: "ACTIVE" },
        orderBy: { createdAt: "asc" },
      });

      if (next) {
        await prisma.bankAccount.update({ where: { id: next.id }, data: { isPrimary: true } });
      }
    }

    const { displayLabel, masked } = bankDisplay(bank.provider, bank.last4);

    return reply.send({
      bankAccount: {
        ...bank,
        displayLabel,
        masked,
      },
    });
  });
};
