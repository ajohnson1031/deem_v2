import { describe, expect, it } from "vitest";

import { MockCryptoProvider } from "../crypto";
import { MockGiftCardProvider } from "../giftcard";
import { MockKycProvider } from "../kyc";
import { MockPayoutProvider } from "../payout";
import { mockScenarioReason, shouldFailScenario } from "../scenarios";

describe("mock provider scenarios", () => {
  it("detects active scenario", () => {
    expect(
      shouldFailScenario(
        {
          MOCK_PROVIDER_SCENARIO: "payout_fail",
        },
        "payout_fail",
      ),
    ).toBe(true);
  });

  it("returns stable scenario reasons", () => {
    expect(mockScenarioReason("crypto_buy_fail")).toBe("MOCK_CRYPTO_BUY_FAILED");
  });

  it("forces mock gift card capture failure", async () => {
    const provider = new MockGiftCardProvider({
      MOCK_PROVIDER_SCENARIO: "giftcard_capture_fail",
    });

    await expect(provider.captureValue({ conversionId: "conv_123" })).resolves.toEqual({
      ok: false,
      reason: "MOCK_GIFTCARD_CAPTURE_DECLINED",
    });
  });

  it("forces mock crypto buy failure", async () => {
    const provider = new MockCryptoProvider({
      MOCK_PROVIDER_SCENARIO: "crypto_buy_fail",
    });

    await expect(provider.buyXrp({ conversionId: "conv_123" })).resolves.toEqual({
      ok: false,
      reason: "MOCK_CRYPTO_BUY_FAILED",
    });
  });

  it("forces mock crypto sell failure", async () => {
    const provider = new MockCryptoProvider({
      MOCK_PROVIDER_SCENARIO: "crypto_sell_fail",
    });

    await expect(provider.sellXrp({ conversionId: "conv_123" })).resolves.toEqual({
      ok: false,
      reason: "MOCK_CRYPTO_SELL_FAILED",
    });
  });

  it("forces mock payout failure", async () => {
    const provider = new MockPayoutProvider({
      MOCK_PROVIDER_SCENARIO: "payout_fail",
    });

    await expect(provider.payoutAch({ conversionId: "conv_123" })).resolves.toEqual({
      ok: false,
      reason: "MOCK_PAYOUT_FAILED",
    });
  });

  it("forces mock kyc failure", async () => {
    const provider = new MockKycProvider({
      MOCK_PROVIDER_SCENARIO: "kyc_fail",
    });

    await expect(provider.ensureVerified({ userId: "user_123" })).resolves.toEqual({
      ok: false,
      reason: "MOCK_KYC_REJECTED",
    });
  });
});
