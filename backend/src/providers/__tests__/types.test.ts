import { describe, expect, it } from "vitest";

import { providerCallPayload } from "../types";

describe("providerCallPayload", () => {
  it("normalizes successful provider calls", () => {
    expect(
      providerCallPayload({
        provider: "crypto",
        op: "buy_xrp",
        result: {
          ok: true,
          providerRef: "buy_ref_123",
          xrpAmount: "34.515",
        },
      }),
    ).toEqual({
      provider: "crypto",
      op: "buy_xrp",
      result: "ok",
      providerRef: "buy_ref_123",
      reason: undefined,
    });
  });

  it("normalizes failed provider calls", () => {
    expect(
      providerCallPayload({
        provider: "payout",
        op: "ach_payout",
        result: {
          ok: false,
          reason: "SANDBOX_PAYOUT_FAILED",
        },
      }),
    ).toEqual({
      provider: "payout",
      op: "ach_payout",
      result: "fail",
      providerRef: undefined,
      reason: "SANDBOX_PAYOUT_FAILED",
    });
  });
});
