import { describe, expect, it } from "vitest";

import { getRetryRecoveryCopy, getRetryRecoveryKind } from "../retryRecovery";

describe("retry recovery copy", () => {
  it("returns null for non-failed conversions", () => {
    expect(
      getRetryRecoveryCopy({
        status: "PAYOUT_PENDING",
      } as any),
    ).toBeNull();
  });

  it("classifies payout failures as recoverable", () => {
    const conversion = {
      status: "FAILED",
      failureReason: "PAYOUT_FAILED",
    } as any;

    expect(getRetryRecoveryKind(conversion)).toBe("PAYOUT");
    expect(getRetryRecoveryCopy(conversion)).toEqual(
      expect.objectContaining({
        kind: "PAYOUT",
        isRecoverable: true,
        primaryLabel: "Start another conversion",
      }),
    );
  });

  it("classifies provider purchase failures", () => {
    expect(
      getRetryRecoveryKind({
        status: "FAILED",
        failureReason: "XRP_PURCHASE_FAILED",
      } as any),
    ).toBe("XRP_PURCHASE");
  });

  it("falls back safely for unknown failures", () => {
    expect(
      getRetryRecoveryCopy({
        status: "FAILED",
        failureReason: "UNKNOWN_FAILURE",
      } as any),
    ).toEqual(
      expect.objectContaining({
        kind: "UNKNOWN",
        isRecoverable: false,
        title: "Conversion failed",
      }),
    );
  });

  it("can classify from display subtitle when failureReason is missing", () => {
    expect(
      getRetryRecoveryKind({
        status: "FAILED",
        displaySubtitle: "Failed: VALUE_CAPTURE_FAILED",
      } as any),
    ).toBe("VALUE_CAPTURE");
  });
});
