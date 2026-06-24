import { describe, expect, it } from "vitest";

import { buildDemoSeedPlan, DEMO_BANK_ID, DEMO_USER_ID } from "../demoSeedPlan";

describe("demo seed plan", () => {
  it("includes the core MVP demo scenarios", () => {
    expect(buildDemoSeedPlan().map((item) => item.scenario)).toEqual([
      "completed",
      "paused_for_bank",
      "failed_payout",
      "failed_crypto_buy",
      "processing",
    ]);
  });

  it("uses deterministic ids", () => {
    expect(buildDemoSeedPlan().map((item) => item.id)).toEqual([
      "demo_conv_completed",
      "demo_conv_paused_for_bank",
      "demo_conv_failed_payout",
      "demo_conv_failed_crypto_buy",
      "demo_conv_processing",
    ]);
  });

  it("creates a paused-for-bank conversion without a bank account", () => {
    const paused = buildDemoSeedPlan().find((item) => item.scenario === "paused_for_bank");

    expect(paused).toEqual(
      expect.objectContaining({
        userId: DEMO_USER_ID,
        bankAccountId: null,
        status: "PAYOUT_PENDING",
      }),
    );
    expect(paused?.events.some((event) => event.type === "WAITING_FOR_BANK")).toBe(true);
  });

  it("creates failed conversions with failure reasons", () => {
    const failed = buildDemoSeedPlan().filter((item) => item.status === "FAILED");

    expect(failed).toHaveLength(2);
    expect(failed.map((item) => item.failureReason)).toEqual([
      "PAYOUT_FAILED",
      "XRP_PURCHASE_FAILED",
    ]);
  });

  it("uses the demo bank for completed and failed payout scenarios", () => {
    const completed = buildDemoSeedPlan().find((item) => item.scenario === "completed");
    const failedPayout = buildDemoSeedPlan().find((item) => item.scenario === "failed_payout");

    expect(completed?.bankAccountId).toBe(DEMO_BANK_ID);
    expect(failedPayout?.bankAccountId).toBe(DEMO_BANK_ID);
  });
});
