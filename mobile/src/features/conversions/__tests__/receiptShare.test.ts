import { describe, expect, it } from "vitest";

import { buildReceiptText } from "../receiptText";

describe("receipt text", () => {
  it("builds receipt text", () => {
    const text = buildReceiptText({
      bankLabel: "Mock Bank •••• 1234",
      conversion: {
        id: "conv_123",
        status: "COMPLETED",
        sourceAmount: { cents: 2500, currency: "USD" },
        fees: { cents: 199, currency: "USD" },
        netAmount: { cents: 2301, currency: "USD" },
        xrpAmount: 34.515,
        createdAt: "2026-06-19T12:00:00.000Z",
        updatedAt: "2026-06-19T12:03:00.000Z",
      } as any,
    });

    expect(text).toContain("Deem Receipt");
    expect(text).toContain("Receipt ID: conv_123");
    expect(text).toContain("Status: Completed");
    expect(text).toContain("Source: $25.00");
    expect(text).toContain("Fees: $1.99");
    expect(text).toContain("Net: $23.01");
    expect(text).toContain("XRP: 34.515");
    expect(text).toContain("Destination: Mock Bank •••• 1234");
  });
});
