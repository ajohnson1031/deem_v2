// src/providers/giftcard/index.ts
import type { AppEnv } from "../../config/env.js";
import type { SandboxContext } from "../../lib/sandbox.js";
import { mockScenarioReason, shouldFailScenario } from "../scenarios.js";
import type { ProviderResult } from "../types.js";

export type CaptureValueResult = ProviderResult;

export interface GiftCardProvider {
  captureValue(args: { conversionId: string }): Promise<CaptureValueResult>;
}

// Simple mock with deterministic scenario toggles
export class MockGiftCardProvider implements GiftCardProvider {
  constructor(private env?: Pick<AppEnv, "MOCK_PROVIDER_SCENARIO">) {}

  async captureValue({ conversionId }: { conversionId: string }): Promise<CaptureValueResult> {
    if (this.env && shouldFailScenario(this.env, "giftcard_capture_fail")) {
      return { ok: false, reason: mockScenarioReason("giftcard_capture_fail") };
    }

    return { ok: true, providerRef: `mock_gc_${conversionId}` };
  }
}

// Real-ish sandbox with delay + failure injection
export class SandboxGiftCardProvider implements GiftCardProvider {
  constructor(private ctx: SandboxContext) {}

  async captureValue({ conversionId }: { conversionId: string }): Promise<CaptureValueResult> {
    await this.ctx.delay();

    if (this.ctx.chance(this.ctx.cfg.failRateGiftCardCapture)) {
      return { ok: false, reason: "SANDBOX_GIFTCARD_CAPTURE_DECLINED" };
    }

    return { ok: true, providerRef: `sb_gc_${conversionId}_${this.ctx.idSuffix()}` };
  }
}
