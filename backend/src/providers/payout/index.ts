// src/providers/payout/index.ts
import type { AppEnv } from "../../config/env.js";
import type { SandboxContext } from "../../lib/sandbox.js";
import { mockScenarioReason, shouldFailScenario } from "../scenarios.js";
import type { ProviderResult } from "../types.js";

export type PayoutResult = ProviderResult;

export interface PayoutProvider {
  payoutAch(args: { conversionId: string }): Promise<PayoutResult>;
  // Sibling to payoutAch, for standalone wallet withdrawals rather than a
  // conversion-linked payout — same interface shape, keyed by withdrawalId
  // instead since a Withdrawal isn't a Conversion.
  payoutBank(args: { withdrawalId: string }): Promise<PayoutResult>;
}

// Mock with deterministic scenario toggles
export class MockPayoutProvider implements PayoutProvider {
  constructor(private env?: Pick<AppEnv, "MOCK_PROVIDER_SCENARIO">) {}

  async payoutAch({ conversionId }: { conversionId: string }): Promise<PayoutResult> {
    if (this.env && shouldFailScenario(this.env, "payout_fail")) {
      return { ok: false, reason: mockScenarioReason("payout_fail") };
    }

    return { ok: true, providerRef: `mock_payout_${conversionId}` };
  }

  async payoutBank({ withdrawalId }: { withdrawalId: string }): Promise<PayoutResult> {
    if (this.env && shouldFailScenario(this.env, "payout_fail")) {
      return { ok: false, reason: mockScenarioReason("payout_fail") };
    }

    return { ok: true, providerRef: `mock_withdrawal_${withdrawalId}` };
  }
}

// Real-ish sandbox with delay + failure injection
export class SandboxPayoutProvider implements PayoutProvider {
  constructor(private ctx: SandboxContext) {}

  async payoutAch({ conversionId }: { conversionId: string }): Promise<PayoutResult> {
    await this.ctx.delay();

    if (this.ctx.chance(this.ctx.cfg.failRatePayout)) {
      return { ok: false, reason: "SANDBOX_PAYOUT_FAILED" };
    }

    return { ok: true, providerRef: `sb_payout_${conversionId}_${this.ctx.idSuffix()}` };
  }

  async payoutBank({ withdrawalId }: { withdrawalId: string }): Promise<PayoutResult> {
    await this.ctx.delay();

    if (this.ctx.chance(this.ctx.cfg.failRatePayout)) {
      return { ok: false, reason: "SANDBOX_PAYOUT_FAILED" };
    }

    return { ok: true, providerRef: `sb_withdrawal_${withdrawalId}_${this.ctx.idSuffix()}` };
  }
}
