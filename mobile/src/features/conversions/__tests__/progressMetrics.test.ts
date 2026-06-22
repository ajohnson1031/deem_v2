import { describe, expect, it } from "vitest";

import { getProgressHeadline, getProgressPercent, getProgressTone } from "../progressMetrics";

describe("progress metrics", () => {
  it("returns expected percent from json library", () => {
    expect(
      getProgressPercent({
        status: "XRP_PURCHASE_PENDING",
      } as any),
    ).toBe(60);
  });

  it("returns completed percent from json library", () => {
    expect(
      getProgressPercent({
        status: "COMPLETED",
      } as any),
    ).toBe(100);
  });

  it("returns payout headline from json library", () => {
    expect(
      getProgressHeadline(
        {
          status: "PAYOUT_PENDING",
        } as any,
        [],
      ),
    ).toBe("Preparing payout");
  });

  it("returns completed tone from json library", () => {
    expect(
      getProgressTone(
        {
          status: "COMPLETED",
        } as any,
        [],
      ),
    ).toBe("good");
  });

  it("returns failed tone from json library", () => {
    expect(
      getProgressTone(
        {
          status: "FAILED",
        } as any,
        [],
      ),
    ).toBe("bad");
  });

  it("uses waiting-for-bank copy when timeline has WAITING_FOR_BANK", () => {
    expect(
      getProgressHeadline(
        {
          status: "PAYOUT_PENDING",
        } as any,
        [
          {
            type: "WAITING_FOR_BANK",
          } as any,
        ],
      ),
    ).toBe("Waiting for bank account");

    expect(
      getProgressTone(
        {
          status: "PAYOUT_PENDING",
        } as any,
        [
          {
            type: "WAITING_FOR_BANK",
          } as any,
        ],
      ),
    ).toBe("warn");
  });
});
