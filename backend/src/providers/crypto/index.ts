// src/providers/crypto/index.ts
import type { AppEnv } from "../../config/env.js";
import { prisma } from "../../db/prisma.js";
import type { SandboxContext } from "../../lib/sandbox.js";
import { dropsToXrpString, xrpToDrops } from "../../lib/xrp.js";
import { mockScenarioReason, shouldFailScenario } from "../scenarios.js";
import type { ProviderResult } from "../types.js";

export type BuyXrpResult = ProviderResult<{ xrpAmount?: string | number }>;

export type SellXrpResult = ProviderResult;

export interface CryptoProvider {
  buyXrp(args: { conversionId: string }): Promise<BuyXrpResult>;
  sellXrp(args: { conversionId: string }): Promise<SellXrpResult>;
}

// Mock with deterministic scenario toggles
export class MockCryptoProvider implements CryptoProvider {
  constructor(private env?: Pick<AppEnv, "MOCK_PROVIDER_SCENARIO">) {}

  async buyXrp({ conversionId }: { conversionId: string }): Promise<BuyXrpResult> {
    if (this.env && shouldFailScenario(this.env, "crypto_buy_fail")) {
      return { ok: false, reason: mockScenarioReason("crypto_buy_fail") };
    }

    return { ok: true, providerRef: `mock_buy_${conversionId}` };
  }

  async sellXrp({ conversionId }: { conversionId: string }): Promise<SellXrpResult> {
    if (this.env && shouldFailScenario(this.env, "crypto_sell_fail")) {
      return { ok: false, reason: mockScenarioReason("crypto_sell_fail") };
    }

    return { ok: true, providerRef: `mock_sell_${conversionId}` };
  }
}

// Real-ish sandbox with delay + failure + buy slippage
export class SandboxCryptoProvider implements CryptoProvider {
  constructor(private ctx: SandboxContext) {}

  async buyXrp({ conversionId }: { conversionId: string }): Promise<BuyXrpResult> {
    await this.ctx.delay();

    if (this.ctx.chance(this.ctx.cfg.failRateCryptoBuy)) {
      return { ok: false, reason: "SANDBOX_CRYPTO_BUY_FAILED" };
    }

    const conv = await prisma.conversion.findUnique({
      where: { id: conversionId },
      select: { xrpAmount: true },
    });

    if (!conv?.xrpAmount) {
      return { ok: false, reason: "SANDBOX_CRYPTO_BUY_MISSING_XRP_AMOUNT" };
    }

    // Apply slippage in drops (precise)
    const baseDrops = xrpToDrops(conv.xrpAmount);
    const bps = this.ctx.slippageBps(); // [-max..+max]
    const adjustedDrops = (baseDrops * BigInt(10_000 + bps)) / 10_000n;
    const xrpAmount = dropsToXrpString(adjustedDrops);

    return { ok: true, providerRef: `sb_buy_${conversionId}_${this.ctx.idSuffix()}`, xrpAmount };
  }

  async sellXrp({ conversionId }: { conversionId: string }): Promise<SellXrpResult> {
    await this.ctx.delay();

    if (this.ctx.chance(this.ctx.cfg.failRateCryptoSell)) {
      return { ok: false, reason: "SANDBOX_CRYPTO_SELL_FAILED" };
    }

    return { ok: true, providerRef: `sb_sell_${conversionId}_${this.ctx.idSuffix()}` };
  }
}
