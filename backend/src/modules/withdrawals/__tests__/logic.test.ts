import { describe, expect, it } from "vitest";

import {
  getWithdrawalDisplayStatus,
  netCentsAfterFee,
  usdCentsFromXrp,
  WITHDRAWAL_FEE_CENTS,
} from "../logic.js";

describe("usdCentsFromXrp", () => {
  it("converts XRP to USD cents at the given rate", () => {
    // 145.28 XRP at 1.5 USD/XRP -> 96.8533... USD -> 9685 cents
    expect(usdCentsFromXrp(145.28, 1.5)).toBe(9685);
  });

  it("rounds to the nearest cent", () => {
    expect(usdCentsFromXrp(1, 1.5)).toBe(67); // 0.6666... USD -> 67 cents
  });
});

describe("netCentsAfterFee", () => {
  it("subtracts the flat fee", () => {
    expect(netCentsAfterFee(1000)).toBe(1000 - WITHDRAWAL_FEE_CENTS);
  });

  it("clamps at zero rather than going negative", () => {
    expect(netCentsAfterFee(10)).toBe(0);
  });

  it("accepts a custom fee for testing edge cases", () => {
    expect(netCentsAfterFee(1000, 100)).toBe(900);
  });
});

describe("getWithdrawalDisplayStatus", () => {
  it("marks pending and processing as non-terminal", () => {
    expect(getWithdrawalDisplayStatus("PENDING").isTerminal).toBe(false);
    expect(getWithdrawalDisplayStatus("PROCESSING").isTerminal).toBe(false);
  });

  it("marks completed and failed as terminal with 100% progress", () => {
    const completed = getWithdrawalDisplayStatus("COMPLETED");
    expect(completed.isTerminal).toBe(true);
    expect(completed.processingPercent).toBe(100);

    const failed = getWithdrawalDisplayStatus("FAILED");
    expect(failed.isTerminal).toBe(true);
    expect(failed.processingPercent).toBe(100);
  });

  it("includes the failure reason in the failed subtitle when provided", () => {
    const failed = getWithdrawalDisplayStatus("FAILED", "PAYOUT_FAILED");
    expect(failed.displaySubtitle).toContain("PAYOUT_FAILED");
  });
});
