import { describe, expect, it } from "vitest";

import type { AppEnv } from "../../config/env";
import { buildSandboxConfig } from "../sandbox";
import { getSandboxPresetConfig, SANDBOX_PRESETS } from "../sandboxPresets";

const baseEnv: AppEnv = {
  JWT_SECRET: "secret",
  DATABASE_URL: "postgres://example",
  REDIS_URL: "redis://example",
  ADMIN_API_KEY: "admin",
  GIFTCARD_PROVIDER: "sandbox",
  CRYPTO_PROVIDER: "sandbox",
  PAYOUT_PROVIDER: "sandbox",
  KYC_PROVIDER: "sandbox",
  MOCK_PROVIDER_SCENARIO: "success",
  SANDBOX_PRESET: "custom",
  SANDBOX_SEED: 7,
  SANDBOX_DELAY_MIN_MS: 150,
  SANDBOX_DELAY_MAX_MS: 900,
  SANDBOX_FAIL_RATE_GIFTCARD_CAPTURE: 0.03,
  SANDBOX_FAIL_RATE_CRYPTO_BUY: 0.02,
  SANDBOX_FAIL_RATE_CRYPTO_SELL: 0.02,
  SANDBOX_FAIL_RATE_PAYOUT: 0.02,
  SANDBOX_FAIL_RATE_KYC: 0.01,
  SANDBOX_BUY_SLIPPAGE_BPS_MAX: 25,
};

describe("sandbox presets", () => {
  it("returns null for custom preset", () => {
    expect(getSandboxPresetConfig("custom")).toBeNull();
  });

  it("defines happy path as no failures and no slippage", () => {
    expect(SANDBOX_PRESETS.happy_path).toEqual(
      expect.objectContaining({
        failRateGiftCardCapture: 0,
        failRateCryptoBuy: 0,
        failRateCryptoSell: 0,
        failRatePayout: 0,
        failRateKyc: 0,
        buySlippageBpsMax: 0,
      }),
    );
  });

  it("uses env values for custom preset", () => {
    expect(buildSandboxConfig(baseEnv)).toEqual({
      seed: 7,
      delayMinMs: 150,
      delayMaxMs: 900,
      failRateGiftCardCapture: 0.03,
      failRateCryptoBuy: 0.02,
      failRateCryptoSell: 0.02,
      failRatePayout: 0.02,
      failRateKyc: 0.01,
      buySlippageBpsMax: 25,
    });
  });

  it("overrides sandbox values for happy path preset", () => {
    expect(
      buildSandboxConfig({
        ...baseEnv,
        SANDBOX_PRESET: "happy_path",
        SANDBOX_FAIL_RATE_PAYOUT: 1,
        SANDBOX_DELAY_MIN_MS: 999,
        SANDBOX_DELAY_MAX_MS: 999,
      }),
    ).toEqual({
      seed: 7,
      delayMinMs: 50,
      delayMaxMs: 150,
      failRateGiftCardCapture: 0,
      failRateCryptoBuy: 0,
      failRateCryptoSell: 0,
      failRatePayout: 0,
      failRateKyc: 0,
      buySlippageBpsMax: 0,
    });
  });

  it("defines deterministic failure presets", () => {
    expect(buildSandboxConfig({ ...baseEnv, SANDBOX_PRESET: "kyc_failure" }).failRateKyc).toBe(1);
    expect(
      buildSandboxConfig({ ...baseEnv, SANDBOX_PRESET: "payout_failure" }).failRatePayout,
    ).toBe(1);
  });

  it("defines provider outage and chaos presets", () => {
    expect(buildSandboxConfig({ ...baseEnv, SANDBOX_PRESET: "provider_outage" })).toEqual(
      expect.objectContaining({
        failRateGiftCardCapture: 0.5,
        failRateCryptoBuy: 0.5,
        failRateCryptoSell: 0.5,
        failRatePayout: 0.5,
      }),
    );

    expect(buildSandboxConfig({ ...baseEnv, SANDBOX_PRESET: "chaos" })).toEqual(
      expect.objectContaining({
        failRateGiftCardCapture: 0.25,
        failRateCryptoBuy: 0.25,
        failRateCryptoSell: 0.25,
        failRatePayout: 0.25,
        failRateKyc: 0.25,
      }),
    );
  });
});
