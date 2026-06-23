import { describe, expect, it } from "vitest";

import { adminAmountRows, adminStatusLabel, eventSummary } from "../adminConversionFormat";

describe("admin conversion format", () => {
  it("prefers ui display status", () => {
    expect(
      adminStatusLabel({
        status: "XRP_PURCHASE_PENDING",
        ui: { displayStatus: "Purchasing XRP" },
      } as any),
    ).toBe("Purchasing XRP");
  });

  it("formats amount rows", () => {
    const rows = adminAmountRows({
      sourceAmount: { cents: 2500, currency: "USD" },
      fees: { cents: 199, currency: "USD" },
      netAmount: { cents: 2301, currency: "USD" },
      xrpAmount: "34.515",
    } as any);

    expect(rows).toEqual([
      ["Source", "$25.00"],
      ["Fees", "$1.99"],
      ["Net", "$23.01"],
      ["XRP", "34.515"],
    ]);
  });

  it("formats event summaries", () => {
    expect(
      eventSummary({
        type: "STATUS_CHANGED",
        createdAt: "2026-06-19T12:00:00.000Z",
      } as any),
    ).toContain("STATUS_CHANGED");
  });
});
