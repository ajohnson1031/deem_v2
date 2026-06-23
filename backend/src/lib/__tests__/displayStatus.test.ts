import { describe, expect, it } from "vitest";

import { getDisplayStatus } from "../displayStatus";

describe("displayStatus", () => {
  it("returns normalized contract fields for active conversions", () => {
    expect(
      getDisplayStatus({
        status: "XRP_PURCHASE_PENDING",
        hasBank: true,
      }),
    ).toEqual(
      expect.objectContaining({
        displayStatus: "Purchasing XRP",
        currentStage: "xrp_purchase",
        nextAction: null,
        processingPercent: 55,
        percentComplete: 55,
        estimatedCompletionMinutes: 3,
        requiresBank: false,
        isTerminal: false,
      }),
    );
  });

  it("returns link-bank next action for payout without bank", () => {
    expect(
      getDisplayStatus({
        status: "PAYOUT_PENDING",
        hasBank: false,
      }),
    ).toEqual(
      expect.objectContaining({
        displayStatus: "Waiting for bank account",
        currentStage: "payout",
        nextAction: "LINK_BANK",
        processingPercent: 85,
        percentComplete: 85,
        estimatedCompletionMinutes: null,
        requiresBank: true,
        isTerminal: false,
      }),
    );
  });

  it("returns terminal contract fields for completed conversions", () => {
    expect(
      getDisplayStatus({
        status: "COMPLETED",
        hasBank: true,
      }),
    ).toEqual(
      expect.objectContaining({
        displayStatus: "Completed",
        currentStage: "completed",
        nextAction: null,
        processingPercent: 100,
        percentComplete: 100,
        estimatedCompletionMinutes: null,
        requiresBank: false,
        isTerminal: true,
      }),
    );
  });
});
