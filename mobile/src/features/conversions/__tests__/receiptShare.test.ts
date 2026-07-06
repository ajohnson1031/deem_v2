import { describe, expect, it } from "vitest";

import { buildReceiptText } from "../receiptText";

describe("receipt text", () => {
  it("builds a polished share receipt", () => {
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
        completedAt: "2026-06-19T12:03:30.000Z",
      } as any,
    });

    expect(text).toContain("Deem Receipt");
    expect(text).toContain("Gift card → XRP conversion");
    expect(text).toContain("34.515 XRP received");
    expect(text).toContain("$23.01 net value");
    expect(text).toContain("Receipt Details");
    expect(text).toContain("Status: Completed");
    expect(text).toContain("From: Gift Card • $25.00");
    expect(text).toContain("To: Mock Bank •••• 1234");
    expect(text).toContain("Transaction ID: conv_123");
    expect(text).toContain("Conversion Summary");
    expect(text).toContain("Source amount: $25.00");
    expect(text).toContain("Processing fee: $1.99");
    expect(text).toContain("Net amount: $23.01");
    expect(text).toContain("XRP amount: 34.515 XRP");
    expect(text).toContain("Keep this receipt for your records.");
  });

  it("falls back cleanly when bank or conversion data is missing", () => {
    const text = buildReceiptText({
      bankLabel: null,
      conversion: null,
    });

    expect(text).toContain("— XRP received");
    expect(text).toContain("— net value");
    expect(text).toContain("Status: Unknown");
    expect(text).toContain("From: Gift Card • —");
    expect(text).toContain("To: XRP Wallet");
    expect(text).toContain("Transaction ID: —");
  });
});
