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
      receiptShareStatus: "idle",
    });

    expect(model.title).toBe("Receipt");
    expect(model.subtitle).toBe("Completed");
    expect(model.hero?.title).toBe("Completed");
    expect(model.hero?.statusLabel).toBe("Completed");
    expect(model.hero?.value).toBe("117.83 XRP");
    expect(model.hero?.subtitle).toBe("XRP received");
    expect(model.sections.detailsTitle).toBe("Receipt Details");
    expect(model.sections.detailsDescription).toBe(
      "Use these details to identify this conversion later.",
    );
    expect(model.actions.shareLabel).toBe("Share Receipt");
    expect(model.actions.shareHint).toBe("Share or save this receipt for your records.");
    expect(model.flags.receiptCopied).toBe(false);
    expect(model.flags.receiptShareStatus).toBe("idle");
    expect(model.flags.isSharingReceipt).toBe(false);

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
    expect(model.actions.doneLabel).toBe("Back to Home");
    expect(model.actions.statusLabel).toBe("View Status");
    expect(model.actions.startAnotherLabel).toBe("Start Another");
  });

  it("shows busy feedback while the native share sheet is opening", () => {
    const model = createReceiptModel({
      conversionId: "conversion-sharing",
      conversion,
      timeline,
      loading: false,
      error: null,
      receiptShareStatus: "sharing",
    });

    expect(model.actions.shareLabel).toBe("Preparing Receipt...");
    expect(model.actions.shareHint).toBe("Opening your share options.");
    expect(model.flags.receiptCopied).toBe(false);
    expect(model.flags.receiptShareStatus).toBe("sharing");
    expect(model.flags.isSharingReceipt).toBe(true);
  });

  it("shows native shared feedback when the share sheet succeeds", () => {
    const model = createReceiptModel({
      conversionId: "conversion-shared",
      conversion: {
        ...conversion,
        id: "conversion-shared",
      },
      timeline: [],
      loading: false,
      error: null,
      receiptShareStatus: "shared",
    });

    expect(model.detailsRows.find((row) => row.label === "To")?.value).toBe("XRP Wallet");
    expect(model.actions.shareLabel).toBe("Receipt Shared");
    expect(model.actions.shareHint).toBe("Your receipt is ready to send or save.");
    expect(model.flags.receiptCopied).toBe(true);
    expect(model.flags.receiptShareStatus).toBe("shared");
    expect(model.summary?.receiptShareStatus).toBe("shared");
  });

  it("shows clipboard fallback feedback when native sharing falls back to copy", () => {
    const model = createReceiptModel({
      conversionId: "conversion-copied",
      conversion: {
        ...conversion,
        id: "conversion-copied",
      },
      timeline: [],
      loading: false,
      error: null,
      receiptShareStatus: "copied",
    });

    expect(model.actions.shareLabel).toBe("Receipt Copied");
    expect(model.actions.shareHint).toBe(
      "A polished receipt summary was copied to your clipboard.",
    );
    expect(model.flags.receiptCopied).toBe(true);
    expect(model.flags.receiptShareStatus).toBe("copied");
    expect(model.summary?.receiptCopied).toBe(true);
  });

  it("keeps backwards-compatible copied state for older callers", () => {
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

    expect(model.actions.shareLabel).toBe("Receipt Copied");
    expect(model.flags.receiptShareStatus).toBe("copied");
  });

  it("creates recovery state when receipt fails to load", () => {
    const model = createReceiptModel({
      conversionId: "conversion-error",
      conversion: null,
      timeline: [],
      loading: false,
      error: "Unable to load receipt.",
      receiptShareStatus: "idle",
    });

    expect(model.stateCard?.title).toBe("Unable to load receipt");
    expect(model.stateCard?.message).toBe("Unable to load receipt.");
    expect(model.stateCard?.primaryLabel).toBe("Try again");
    expect(model.stateCard?.secondaryLabel).toBe("Go home");
    expect(model.hero).toBeNull();
    expect(model.summary).toBeNull();
  });

  it("creates recovery state when receipt id is missing", () => {
    const model = createReceiptModel({
      conversionId: "",
      conversion: null,
      timeline: [],
      loading: false,
      error: null,
      receiptShareStatus: "idle",
    });

    expect(model.stateCard?.title).toBe("Missing receipt");
    expect(model.stateCard?.message).toBe(
      "We couldn’t find a conversion ID for this receipt. Return home and reopen the conversion from Activity.",
    );
    expect(model.stateCard?.primaryLabel).toBe("Go home");
    expect(model.hero).toBeNull();
  });

  it("creates recovery state when receipt is not available yet", () => {
    const model = createReceiptModel({
      conversionId: "conversion-unavailable",
      conversion: null,
      timeline: [],
      loading: false,
      error: null,
      receiptShareStatus: "idle",
    });

    expect(model.stateCard?.title).toBe("Receipt unavailable");
    expect(model.stateCard?.message).toBe(
      "This receipt is not available yet. Return to status to check whether the conversion is still processing.",
    );
    expect(model.stateCard?.primaryLabel).toBe("Go home");
    expect(model.hero).toBeNull();
  });
});
