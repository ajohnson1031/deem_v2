import type { AppEnv } from "../config/env.js";

export type MockProviderScenario =
  | "success"
  | "kyc_fail"
  | "giftcard_capture_fail"
  | "crypto_buy_fail"
  | "crypto_sell_fail"
  | "payout_fail";

export const MOCK_PROVIDER_SCENARIOS: MockProviderScenario[] = [
  "success",
  "kyc_fail",
  "giftcard_capture_fail",
  "crypto_buy_fail",
  "crypto_sell_fail",
  "payout_fail",
];

export function shouldFailScenario(
  env: Pick<AppEnv, "MOCK_PROVIDER_SCENARIO">,
  scenario: MockProviderScenario,
) {
  return env.MOCK_PROVIDER_SCENARIO === scenario;
}

export function mockScenarioReason(scenario: MockProviderScenario) {
  if (scenario === "kyc_fail") return "MOCK_KYC_REJECTED";
  if (scenario === "giftcard_capture_fail") return "MOCK_GIFTCARD_CAPTURE_DECLINED";
  if (scenario === "crypto_buy_fail") return "MOCK_CRYPTO_BUY_FAILED";
  if (scenario === "crypto_sell_fail") return "MOCK_CRYPTO_SELL_FAILED";
  if (scenario === "payout_fail") return "MOCK_PAYOUT_FAILED";

  return "MOCK_UNKNOWN_SCENARIO";
}
