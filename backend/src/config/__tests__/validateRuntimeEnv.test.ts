import { describe, expect, it, vi } from "vitest";

import type { AppEnv } from "../env";
import {
  assertRuntimeEnv,
  formatRuntimeEnvIssues,
  validateRuntimeEnv,
} from "../validateRuntimeEnv";

const baseEnv: AppEnv = {
  JWT_SECRET: "super_secret_jwt_value",
  DATABASE_URL: "postgresql://localhost:5432/deem",
  REDIS_URL: "redis://localhost:6379",
  ADMIN_API_KEY: "admin_key_123456",
  GIFTCARD_PROVIDER: "mock",
  CRYPTO_PROVIDER: "mock",
  PAYOUT_PROVIDER: "mock",
  KYC_PROVIDER: "mock",
  MOCK_PROVIDER_SCENARIO: "success",
  SANDBOX_PRESET: "custom",
  SANDBOX_SEED: 1,
  SANDBOX_DELAY_MIN_MS: 150,
  SANDBOX_DELAY_MAX_MS: 900,
  SANDBOX_FAIL_RATE_GIFTCARD_CAPTURE: 0.03,
  SANDBOX_FAIL_RATE_CRYPTO_BUY: 0.02,
  SANDBOX_FAIL_RATE_CRYPTO_SELL: 0.02,
  SANDBOX_FAIL_RATE_PAYOUT: 0.02,
  SANDBOX_FAIL_RATE_KYC: 0.01,
  SANDBOX_BUY_SLIPPAGE_BPS_MAX: 25,
};

describe("validateRuntimeEnv", () => {
  it("passes a valid env", () => {
    expect(validateRuntimeEnv(baseEnv)).toEqual({
      ok: true,
      errors: [],
      warnings: [],
    });
  });

  it("fails invalid database and redis urls", () => {
    const result = validateRuntimeEnv({
      ...baseEnv,
      DATABASE_URL: "mysql://localhost",
      REDIS_URL: "http://localhost",
    });

    expect(result.ok).toBe(false);
    expect(result.errors.map((item) => item.key)).toEqual(["DATABASE_URL", "REDIS_URL"]);
  });

  it("warns for weak jwt secret", () => {
    const result = validateRuntimeEnv({
      ...baseEnv,
      JWT_SECRET: "short",
    });

    expect(result.ok).toBe(true);
    expect(result.warnings).toEqual([
      expect.objectContaining({
        key: "JWT_SECRET",
      }),
    ]);
  });

  it("warns for default admin key outside production", () => {
    const result = validateRuntimeEnv({
      ...baseEnv,
      ADMIN_API_KEY: "dev_admin_key_change_me",
    });

    expect(result.ok).toBe(true);
    expect(result.warnings).toEqual([
      expect.objectContaining({
        key: "ADMIN_API_KEY",
      }),
    ]);
  });

  it("warns when sandbox providers use custom preset", () => {
    const result = validateRuntimeEnv({
      ...baseEnv,
      GIFTCARD_PROVIDER: "sandbox",
      SANDBOX_PRESET: "custom",
    });

    expect(result.ok).toBe(true);
    expect(result.warnings).toEqual([
      expect.objectContaining({
        key: "SANDBOX_PRESET",
      }),
    ]);
  });

  it("formats issues", () => {
    expect(
      formatRuntimeEnvIssues({
        ok: false,
        errors: [{ level: "error", key: "DATABASE_URL", message: "Bad database." }],
        warnings: [{ level: "warning", key: "JWT_SECRET", message: "Weak secret." }],
      }),
    ).toBe("ERROR DATABASE_URL: Bad database.\nWARN JWT_SECRET: Weak secret.");
  });

  it("throws when validation has errors", () => {
    expect(() =>
      assertRuntimeEnv({
        ...baseEnv,
        DATABASE_URL: "mysql://localhost",
      }),
    ).toThrow("Runtime environment validation failed");
  });

  it("prints warnings but does not throw when validation only has warnings", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);

    expect(() =>
      assertRuntimeEnv({
        ...baseEnv,
        JWT_SECRET: "short",
      }),
    ).not.toThrow();

    expect(warn).toHaveBeenCalled();

    warn.mockRestore();
  });
});
