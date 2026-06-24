import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";

import { prisma } from "../../db/prisma.js";
import { requireAdmin } from "../../lib/admin.js";
import { getDisplayStatus } from "../../lib/displayStatus.js";

function toSearchItem(conversion: any) {
  const ui = getDisplayStatus({
    status: conversion.status,
    hasBank: Boolean(conversion.bankAccountId),
    failureReason: conversion.failureReason ?? null,
  });

  return {
    id: conversion.id,
    userId: conversion.userId,
    status: conversion.status,
    displayStatus: ui.displayStatus,
    currentStage: ui.currentStage,
    nextAction: ui.nextAction,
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
        }
      : null,
    bankAccount: conversion.bankAccount
      ? {
          id: conversion.bankAccount.id,
          provider: conversion.bankAccount.provider,
          last4: conversion.bankAccount.last4 ?? null,
        }
      : null,
  };
}

export const adminSearchRoutes: FastifyPluginAsync = async (app) => {
  app.get("/conversions", async (req, reply) => {
    await requireAdmin(req, reply);
    if (reply.sent) return;

    const query = z
      .object({
        q: z.string().trim().optional().default(""),
        status: z.string().trim().optional().default("all"),
        limit: z.coerce.number().int().min(1).max(100).default(25),
      })
      .parse(req.query);

    const search = query.q.trim();
    const status = query.status.trim();

    const statusWhere = status && status !== "all" ? { status: status as any } : {};

    const where =
      search.length > 0
        ? {
            AND: [
              statusWhere,
              {
                OR: [
                  { id: { contains: search, mode: "insensitive" as const } },
                  { userId: { contains: search, mode: "insensitive" as const } },
                  { giftCardId: { contains: search, mode: "insensitive" as const } },
                  { bankAccountId: { contains: search, mode: "insensitive" as const } },
                  {
                    user: {
                      OR: [
                        { email: { contains: search, mode: "insensitive" as const } },
                        { phone: { contains: search, mode: "insensitive" as const } },
                      ],
                    },
                  },
                ],
              },
            ],
          }
        : statusWhere;

    const items = await prisma.conversion.findMany({
      where: where as any,
      orderBy: { updatedAt: "desc" },
      take: query.limit,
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
          },
        },
        bankAccount: {
          select: {
            id: true,
            provider: true,
            last4: true,
          },
        },
      },
    });

    return reply.send({
      query: search,
      status,
      count: items.length,
      items: items.map(toSearchItem),
    });
  });
};
