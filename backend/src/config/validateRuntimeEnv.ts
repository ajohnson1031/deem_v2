import type { AppEnv } from "./env.js";

export type RuntimeEnvIssueLevel = "error" | "warning";

export type RuntimeEnvIssue = {
  level: RuntimeEnvIssueLevel;
  key: string;
  message: string;
};

export type RuntimeEnvValidationResult = {
  ok: boolean;
  errors: RuntimeEnvIssue[];
  warnings: RuntimeEnvIssue[];
};

function issue(level: RuntimeEnvIssueLevel, key: string, message: string): RuntimeEnvIssue {
  return { level, key, message };
}

function isProductionLike() {
  return process.env.NODE_ENV === "production";
}

export function validateRuntimeEnv(env: AppEnv): RuntimeEnvValidationResult {
  const errors: RuntimeEnvIssue[] = [];
  const warnings: RuntimeEnvIssue[] = [];

  if (
    !env.DATABASE_URL.startsWith("postgres://") &&
    !env.DATABASE_URL.startsWith("postgresql://")
  ) {
    errors.push(
      issue("error", "DATABASE_URL", "DATABASE_URL must be a PostgreSQL connection string."),
    );
  }

  if (!env.REDIS_URL.startsWith("redis://") && !env.REDIS_URL.startsWith("rediss://")) {
    errors.push(issue("error", "REDIS_URL", "REDIS_URL must be a Redis connection string."));
  }

  if (env.JWT_SECRET.length < 16) {
    warnings.push(issue("warning", "JWT_SECRET", "JWT_SECRET should be at least 16 characters."));
  }

  if (env.ADMIN_API_KEY === "dev_admin_key_change_me") {
    const target = isProductionLike() ? errors : warnings;
    target.push(
      issue(
        isProductionLike() ? "error" : "warning",
        "ADMIN_API_KEY",
        "ADMIN_API_KEY is still using the development default.",
      ),
    );
  }

  const providerModes = [
    ["GIFTCARD_PROVIDER", env.GIFTCARD_PROVIDER],
    ["CRYPTO_PROVIDER", env.CRYPTO_PROVIDER],
    ["PAYOUT_PROVIDER", env.PAYOUT_PROVIDER],
    ["KYC_PROVIDER", env.KYC_PROVIDER],
  ] as const;

  const sandboxProviders = providerModes.filter(([, value]) => value === "sandbox");

  if (sandboxProviders.length > 0 && env.SANDBOX_PRESET === "custom") {
    warnings.push(
      issue(
        "warning",
        "SANDBOX_PRESET",
        "At least one provider uses sandbox mode while SANDBOX_PRESET is custom. Confirm individual sandbox failure-rate env vars are intentional.",
      ),
    );
  }

  if (
    env.MOCK_PROVIDER_SCENARIO !== "success" &&
    providerModes.every(([, value]) => value === "sandbox")
  ) {
    warnings.push(
      issue(
        "warning",
        "MOCK_PROVIDER_SCENARIO",
        "MOCK_PROVIDER_SCENARIO is ignored when every provider is set to sandbox.",
      ),
    );
  }

  if (env.SANDBOX_DELAY_MAX_MS < env.SANDBOX_DELAY_MIN_MS) {
    errors.push(
      issue(
        "error",
        "SANDBOX_DELAY_MAX_MS",
        "SANDBOX_DELAY_MAX_MS must be greater than or equal to SANDBOX_DELAY_MIN_MS.",
      ),
    );
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
  };
}

export function formatRuntimeEnvIssues(result: RuntimeEnvValidationResult) {
  const lines = [
    ...result.errors.map((item) => `ERROR ${item.key}: ${item.message}`),
    ...result.warnings.map((item) => `WARN ${item.key}: ${item.message}`),
  ];

  return lines.join("\n");
}

export function assertRuntimeEnv(env: AppEnv) {
  const result = validateRuntimeEnv(env);

  if (result.warnings.length > 0) {
    console.warn("⚠️ Runtime environment warnings:");
    console.warn(formatRuntimeEnvIssues({ ...result, errors: [] }));
  }

  if (!result.ok) {
    console.error("❌ Runtime environment validation failed:");
    console.error(formatRuntimeEnvIssues({ ...result, warnings: [] }));
    throw new Error("Runtime environment validation failed");
  }

  return result;
}
