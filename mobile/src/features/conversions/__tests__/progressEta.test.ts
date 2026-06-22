import { describe, expect, it } from "vitest";

import { getProgressEta, requiresUserAction } from "../progressEta";

describe("progress eta", () => {
  it("returns eta for payout pending", () => {
    expect(
      getProgressEta(
        {
          status: "PAYOUT_PENDING",
        } as any,
        [],
      ),
    ).toBe("1–5 minutes");
  });

  it("returns null when waiting for bank", () => {
    expect(
      getProgressEta(
        {
          status: "PAYOUT_PENDING",
          requiresBank: true,
        } as any,
        [],
      ),
    ).toBeNull();
  });

  it("detects waiting for bank timeline events", () => {
    expect(
      requiresUserAction({} as any, [
        {
          type: "WAITING_FOR_BANK",
        } as any,
      ]),
    ).toBe(true);
  });

  it("returns false when no action required", () => {
    expect(
      requiresUserAction(
        {
          requiresBank: false,
        } as any,
        [],
      ),
    ).toBe(false);
  });
});
