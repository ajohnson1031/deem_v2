import { Prisma } from "@prisma/client";

import "../bootstrap/env.ts";
import { prisma } from "../db/prisma.js";
import { newId } from "../lib/ids.js";
import {
  buildDemoSeedPlan,
  DEMO_BANK_ID,
  DEMO_GIFTCARD_ID,
  DEMO_KYC_PENDING_BANK_ID,
  DEMO_KYC_PENDING_USER_ID,
  DEMO_USER_ID,
} from "./demoSeedPlan.js";

async function main() {
  const plan = buildDemoSeedPlan();

  await prisma.user.upsert({
    where: { id: DEMO_USER_ID },
    update: {
      email: "demo@deem.local",
      phone: "+15555550100",
      kycStatus: "VERIFIED",
    },
    create: {
      id: DEMO_USER_ID,
      email: "demo@deem.local",
      phone: "+15555550100",
      kycStatus: "VERIFIED",
    },
  });

  await prisma.giftCard.upsert({
    where: { id: DEMO_GIFTCARD_ID },
    update: {
      userId: DEMO_USER_ID,
      type: "OPEN_LOOP",
      brand: "Visa",
      last4: "1234",
      tokenRef: "demo_token_visa_1234",
      status: "ACTIVE",
    },
    create: {
      id: DEMO_GIFTCARD_ID,
      userId: DEMO_USER_ID,
      type: "OPEN_LOOP",
      brand: "Visa",
      last4: "1234",
      tokenRef: "demo_token_visa_1234",
      status: "ACTIVE",
    },
  });

  await prisma.bankAccount.upsert({
    where: { id: DEMO_BANK_ID },
    update: {
      userId: DEMO_USER_ID,
      provider: "mock_plaid",
      providerRef: "demo_plaid_account_6789",
      last4: "6789",
      status: "ACTIVE",
    },
    create: {
      id: DEMO_BANK_ID,
      userId: DEMO_USER_ID,
      provider: "mock_plaid",
      providerRef: "demo_plaid_account_6789",
      last4: "6789",
      status: "ACTIVE",
    },
  });

  await prisma.wallet.upsert({
    where: { userId: DEMO_USER_ID },
    update: {},
    create: {
      id: "demo_wallet_primary",
      userId: DEMO_USER_ID,
      xrpDrops: 0n,
    },
  });

  // Second demo identity: sign in with phone +15555550200 to hit the withdraw
  // KYC gate — has a wallet balance + bank account already set up so the
  // only blocker is identity verification, not the other prerequisite gates.
  await prisma.user.upsert({
    where: { id: DEMO_KYC_PENDING_USER_ID },
    update: {
      email: "demo-kyc@deem.local",
      phone: "+15555550200",
      kycStatus: "NOT_STARTED",
    },
    create: {
      id: DEMO_KYC_PENDING_USER_ID,
      email: "demo-kyc@deem.local",
      phone: "+15555550200",
      kycStatus: "NOT_STARTED",
    },
  });

  await prisma.bankAccount.upsert({
    where: { id: DEMO_KYC_PENDING_BANK_ID },
    update: {
      userId: DEMO_KYC_PENDING_USER_ID,
      provider: "mock_plaid",
      providerRef: "demo_plaid_account_4321",
      last4: "4321",
      status: "ACTIVE",
    },
    create: {
      id: DEMO_KYC_PENDING_BANK_ID,
      userId: DEMO_KYC_PENDING_USER_ID,
      provider: "mock_plaid",
      providerRef: "demo_plaid_account_4321",
      last4: "4321",
      status: "ACTIVE",
    },
  });

  await prisma.wallet.upsert({
    where: { userId: DEMO_KYC_PENDING_USER_ID },
    update: { xrpDrops: 100_000_000n },
    create: {
      id: "demo_wallet_kyc_pending",
      userId: DEMO_KYC_PENDING_USER_ID,
      xrpDrops: 100_000_000n, // 100 XRP, enough to test a withdrawal amount
    },
  });

  for (const conversion of plan) {
    await prisma.quote.upsert({
      where: { id: conversion.quoteId },
      update: {
        userId: conversion.userId,
        giftCardId: conversion.giftCardId,
        balanceUsd: conversion.sourceAmountUsd,
        feeBreakdown: {
          processingFeeCents: conversion.feesUsd,
          networkFeeCents: 0,
        },
        rate: new Prisma.Decimal("1.5"),
        xrpEstimate: new Prisma.Decimal(conversion.xrpAmount),
        expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      },
      create: {
        id: conversion.quoteId,
        userId: conversion.userId,
        giftCardId: conversion.giftCardId,
        balanceUsd: conversion.sourceAmountUsd,
        feeBreakdown: {
          processingFeeCents: conversion.feesUsd,
          networkFeeCents: 0,
        },
        rate: new Prisma.Decimal("1.5"),
        xrpEstimate: new Prisma.Decimal(conversion.xrpAmount),
        expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      },
    });

    await prisma.conversion.upsert({
      where: { id: conversion.id },
      update: {
        userId: conversion.userId,
        giftCardId: conversion.giftCardId,
        bankAccountId: conversion.bankAccountId,
        quoteId: conversion.quoteId,
        sourceAmountUsd: conversion.sourceAmountUsd,
        feesUsd: conversion.feesUsd,
        xrpAmount: new Prisma.Decimal(conversion.xrpAmount),
        status: conversion.status,
        failureReason: conversion.failureReason ?? null,
      },
      create: {
        id: conversion.id,
        userId: conversion.userId,
        giftCardId: conversion.giftCardId,
        bankAccountId: conversion.bankAccountId,
        quoteId: conversion.quoteId,
        sourceAmountUsd: conversion.sourceAmountUsd,
        feesUsd: conversion.feesUsd,
        xrpAmount: new Prisma.Decimal(conversion.xrpAmount),
        status: conversion.status,
        failureReason: conversion.failureReason ?? null,
      },
    });

    await prisma.conversionEvent.deleteMany({
      where: { conversionId: conversion.id },
    });

    for (const event of conversion.events) {
      await prisma.conversionEvent.create({
        data: {
          id: newId(),
          conversionId: conversion.id,
          type: event.type,
          payload: event.payload,
        },
      });
    }
  }

  console.log("✅ Seeded Deem demo data");
  console.log(`User: ${DEMO_USER_ID} / demo@deem.local`);
  console.log(`Conversions: ${plan.map((item) => item.id).join(", ")}`);
  console.log(
    `KYC-pending user: ${DEMO_KYC_PENDING_USER_ID} / +15555550200 (sign in to test the withdraw KYC gate)`,
  );
}

main()
  .catch((error) => {
    console.error("❌ Failed to seed Deem demo data");
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
