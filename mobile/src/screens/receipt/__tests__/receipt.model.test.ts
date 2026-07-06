import { describe, expect, it } from "vitest";

import { createReceiptModel } from "../receipt.model";

const conversion = {
  id: "conversion-123",
  status: "COMPLETED",
  displayStatus: "Completed",
  displaySubtitle: "XRP conversion complete.",
  processingPercent: 100,
  currentStage: "Complete",
  isTerminal: true,
  sourceAmount: { cents: 7500, currency: "USD" },
  fees: { cents: 199, currency: "USD" },
  netAmount: { cents: 7301, currency: "USD" },
  xrpAmount: 117.83,
  updatedAt: "Today, 10:14 AM",
};

const timeline = [
  {
    id: "event-bank",
    kind: "bank",
    displayLabel: "Chase Checking",
    masked: "4321",
    title: "Bank destination attached",
    message: "Payout destination was confirmed.",
    at: "Today, 10:00 AM",
  },
];

describe("createReceiptModel", () => {
  it("creates the simplified SSOT receipt contract", () => {
    const model = createReceiptModel({
      conversionId: "conversion-123",
      conversion,
      timeline,
      loading: false,
      error: null,
      receiptCopied: false,
    });

    expect(model.title).toBe("Receipt");
    expect(model.subtitle).toBe("Completed");
    expect(model.hero?.title).toBe("Completed");
    expect(model.hero?.value).toBe("117.83 XRP");
    expect(model.hero?.subtitle).toBe("XRP received");
    expect(model.actions.shareLabel).toBe("Share Receipt");
    expect(model.actions.shareHint).toBe("Copy a receipt summary you can save or send.");
    expect(model.flags.receiptCopied).toBe(false);

    expect(model.detailsRows.map((row) => row.label)).toEqual([
      "From",
      "To",
      "Date",
      "Transaction ID",
    ]);
    expect(model.detailsRows.find((row) => row.label === "From")?.value).toBe("Gift Card • $75.00");
    expect(model.detailsRows.find((row) => row.label === "To")?.value).toBe("Chase Checking");
    expect(model.detailsRows.find((row) => row.label === "Date")?.value).toBe("Today, 10:14 AM");
    expect(model.detailsRows.find((row) => row.label === "Transaction ID")?.value).toBe(
      "conversion-123",
    );
  });

  it("falls back to XRP wallet when no bank event exists", () => {
    const model = createReceiptModel({
      conversionId: "conversion-wallet",
      conversion: {
        ...conversion,
        id: "conversion-wallet",
      },
      timeline: [],
      loading: false,
      error: null,
      receiptCopied: true,
    });

    expect(model.detailsRows.find((row) => row.label === "To")?.value).toBe("XRP Wallet");
    expect(model.actions.shareLabel).toBe("Receipt Shared");
    expect(model.actions.shareHint).toBe(
      "A polished receipt summary was copied to your clipboard.",
    );
    expect(model.flags.receiptCopied).toBe(true);
    expect(model.summary?.receiptCopied).toBe(true);
  });

  it("creates recovery state when receipt is unavailable", () => {
    const model = createReceiptModel({
      conversionId: "conversion-error",
      conversion: null,
      timeline: [],
      loading: false,
      error: "Unable to load receipt.",
      receiptCopied: false,
    });

    expect(model.stateCard?.title).toBe("Unable to load receipt");
    expect(model.stateCard?.primaryLabel).toBe("Try again");
    expect(model.hero).toBeNull();
  });
});
