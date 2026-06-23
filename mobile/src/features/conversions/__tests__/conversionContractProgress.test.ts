import { describe, expect, it } from "vitest";

import { getProgressEta, requiresUserAction } from "../progressEta";
import { getProgressHeadline, getProgressPercent, getProgressTone } from "../progressMetrics";

describe("conversion contract progress helpers", () => {
  it("prefers backend percentComplete over local copy", () => {
    expect(
      getProgressPercent({
        id: "conv_123",
        status: "XRP_PURCHASE_PENDING",
        displayStatus: "Purchasing XRP",
        percentComplete: 57,
      } as any),
    ).toBe(57);
  });

  it("falls back to processingPercent when percentComplete is not present", () => {
    expect(
      getProgressPercent({
        id: "conv_123",
        status: "XRP_PURCHASE_PENDING",
        displayStatus: "Purchasing XRP",
        processingPercent: 55,
      } as any),
    ).toBe(55);
  });

  it("prefers backend displayStatus for headline", () => {
    expect(
      getProgressHeadline(
        {
          id: "conv_123",
          status: "XRP_PURCHASE_PENDING",
          displayStatus: "Purchasing XRP",
        } as any,
        [],
      ),
    ).toBe("Purchasing XRP");
  });

  it("uses nextAction to detect link-bank state", () => {
    const conversion = {
      id: "conv_123",
      status: "PAYOUT_PENDING",
      displayStatus: "Waiting for bank account",
      nextAction: "LINK_BANK",
      requiresBank: true,
    } as any;

    expect(requiresUserAction(conversion, [])).toBe(true);
    expect(getProgressHeadline(conversion, [])).toBe("Waiting for bank account");
    expect(getProgressTone(conversion, [])).toBe("warn");
    expect(getProgressEta(conversion, [])).toBeNull();
  });

  it("formats backend estimatedCompletionMinutes", () => {
    expect(
      getProgressEta(
        {
          id: "conv_123",
          status: "XRP_PURCHASE_PENDING",
          displayStatus: "Purchasing XRP",
          estimatedCompletionMinutes: 3,
        } as any,
        [],
      ),
    ).toBe("3 minutes");
  });
});
