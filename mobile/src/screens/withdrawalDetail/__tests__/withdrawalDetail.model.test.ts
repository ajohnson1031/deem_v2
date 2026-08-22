import { describe, expect, it } from "vitest";

import type { WithdrawalDto } from "@/src/lib/contracts";

import { createWithdrawalDetailModel } from "../withdrawalDetail.model";

const base: WithdrawalDto = {
  id: "wd_123",
  status: "PROCESSING",
  displayStatus: "Processing",
  processingPercent: 60,
  currentStage: "processing",
  isTerminal: false,
  xrpAmount: 145.28,
  fees: { cents: 50, currency: "USD" },
  netAmount: { cents: 9635, currency: "USD" },
  // displayLabel mirrors the real backend's bankDisplay() shape: "<provider> <masked>".
  bankAccount: {
    id: "bank-1",
    provider: "Chase",
    displayLabel: "Chase •••• 4321",
    masked: "•••• 4321",
  },
  createdAt: "2026-07-28T09:41:00.000Z",
  updatedAt: "2026-07-28T09:41:05.000Z",
};

describe("createWithdrawalDetailModel", () => {
  it("shows a loading stage before any withdrawal has arrived", () => {
    const model = createWithdrawalDetailModel({ withdrawal: null, loading: true, error: null });

    expect(model.stage).toBe("loading");
    expect(model.loading).toBe(true);
  });

  it("maps a processing withdrawal to the pending stage with detail rows", () => {
    const model = createWithdrawalDetailModel({ withdrawal: base, loading: false, error: null });

    expect(model.stage).toBe("pending");
    expect(model.isTerminal).toBe(false);
    expect(model.amountLabel).toBe("$96.35");
    expect(model.rows.map((row) => row.label)).toEqual([
      "Amount (XRP)",
      "Fee",
      "Destination",
      "Submitted",
      "Estimated Arrival",
    ]);
    expect(model.rows.find((row) => row.label === "Destination")?.value).toBe("Chase •••• 4321");
    expect(model.actions.primaryLabel).toBe("Back to Wallet");
    expect(model.actions.secondaryLabel).toBeNull();
  });

  it("maps a completed withdrawal to the completed stage", () => {
    const model = createWithdrawalDetailModel({
      withdrawal: {
        ...base,
        status: "COMPLETED",
        displayStatus: "Completed",
        currentStage: "completed",
        isTerminal: true,
      },
      loading: false,
      error: null,
    });

    expect(model.stage).toBe("completed");
    expect(model.isTerminal).toBe(true);
    expect(model.rows.find((row) => row.label === "Completed")).toBeTruthy();
  });

  it("maps a failed withdrawal to the failed stage with a retry action", () => {
    const model = createWithdrawalDetailModel({
      withdrawal: {
        ...base,
        status: "FAILED",
        displayStatus: "Failed",
        currentStage: "failed",
        isTerminal: true,
        failureReason: "PAYOUT_FAILED",
      },
      loading: false,
      error: null,
    });

    expect(model.stage).toBe("failed");
    expect(model.failureReason).toBe("PAYOUT_FAILED");
    expect(model.actions.primaryLabel).toBe("Try Again");
    expect(model.actions.secondaryLabel).toBe("Back to Wallet");
  });

  describe("named processing steps", () => {
    it("shows the first two steps done and step 3 active while pending/processing", () => {
      const model = createWithdrawalDetailModel({ withdrawal: base, loading: false, error: null });

      expect(model.steps.map((step) => step.title)).toEqual([
        "Request verified",
        "Converting XRP to RLUSD",
        "Sending to bank",
        "Complete",
      ]);
      expect(model.steps.map((step) => step.state)).toEqual(["done", "done", "current", "pending"]);
    });

    it("marks every step done once completed", () => {
      const model = createWithdrawalDetailModel({
        withdrawal: { ...base, status: "COMPLETED", currentStage: "completed", isTerminal: true },
        loading: false,
        error: null,
      });

      expect(model.steps.every((step) => step.state === "done")).toBe(true);
    });

    it("leaves step 3 as the active/failed step when the payout fails", () => {
      const model = createWithdrawalDetailModel({
        withdrawal: {
          ...base,
          status: "FAILED",
          currentStage: "failed",
          isTerminal: true,
          failureReason: "PAYOUT_FAILED",
        },
        loading: false,
        error: null,
      });

      expect(model.steps[2].title).toBe("Sending to bank");
      expect(model.steps[2].state).toBe("current");
      expect(model.steps[3].state).toBe("pending");
    });

    it("has no steps before a withdrawal has loaded", () => {
      const model = createWithdrawalDetailModel({ withdrawal: null, loading: true, error: null });
      expect(model.steps).toEqual([]);
    });
  });
});
