// src/providers/kyc/index.ts
import type { AppEnv } from "../../config/env.js";
import type { SandboxContext } from "../../lib/sandbox.js";
import { mockScenarioReason, shouldFailScenario } from "../scenarios.js";

export type KycResult = { ok: true } | { ok: false; reason: string };

export interface KycProvider {
  ensureVerified(args: { userId: string }): Promise<KycResult>;
}

// Mock with deterministic scenario toggles
export class MockKycProvider implements KycProvider {
  constructor(private env?: Pick<AppEnv, "MOCK_PROVIDER_SCENARIO">) {}

  async ensureVerified(): Promise<KycResult> {
    if (this.env && shouldFailScenario(this.env, "kyc_fail")) {
      return { ok: false, reason: mockScenarioReason("kyc_fail") };
    }

    return { ok: true };
  }
}

// Real-ish sandbox with delay + failure injection
export class SandboxKycProvider implements KycProvider {
  constructor(private ctx: SandboxContext) {}

  async ensureVerified(): Promise<KycResult> {
    await this.ctx.delay();

    if (this.ctx.chance(this.ctx.cfg.failRateKyc)) {
      return { ok: false, reason: "SANDBOX_KYC_REJECTED" };
    }

    return { ok: true };
  }
}
