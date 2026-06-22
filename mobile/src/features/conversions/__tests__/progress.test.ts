import { describe, expect, it } from "vitest";

import { eventToCard } from "../progress";

describe("conversion progress timeline copy", () => {
  it("maps known status events to product copy", () => {
    const card = eventToCard({
      id: "event_1",
      type: "STATUS_CHANGED",
      kind: "status",
      from: "XRP_PURCHASE_PENDING",
      to: "XRP_PURCHASED",
      at: "2026-06-19T12:00:00.000Z",
    });

    expect(card.title).toBe("XRP purchase completed");
    expect(card.subtitle).toBe("We successfully converted the captured value into XRP.");
    expect(card.severity).toBe("good");
  });

  it("maps known step events to product copy", () => {
    const card = eventToCard({
      id: "event_2",
      type: "STEP_DONE_VALUE_CAPTURE",
      kind: "step",
      step: "VALUE_CAPTURE",
      at: "2026-06-19T12:00:00.000Z",
    });

    expect(card.title).toBe("Gift card value secured");
    expect(card.subtitle).toBe(
      "The gift card value has been captured and is ready for conversion.",
    );
    expect(card.severity).toBe("good");
  });

  it("maps provider success events to product copy", () => {
    const card = eventToCard({
      id: "event_3",
      type: "PROVIDER_CALL",
      kind: "provider",
      provider: "mock",
      op: "buy_xrp",
      result: "ok",
      providerRef: "mock_ref_123",
      at: "2026-06-19T12:00:00.000Z",
    });

    expect(card.title).toBe("XRP purchase update");
    expect(card.subtitle).toBe("The crypto provider completed the XRP purchase.");
    expect(card.severity).toBe("good");
    expect(card.detail).toContain("mock_ref_123");
  });

  it("maps provider failure events to warning copy", () => {
    const card = eventToCard({
      id: "event_4",
      type: "PROVIDER_CALL",
      kind: "provider",
      provider: "mock",
      op: "ach_payout",
      result: "fail",
      reason: "BANK_REJECTED",
      at: "2026-06-19T12:00:00.000Z",
    });

    expect(card.title).toBe("Bank payout update");
    expect(card.subtitle).toContain("The payout provider could not submit the ACH transfer.");
    expect(card.subtitle).toContain("BANK_REJECTED");
    expect(card.severity).toBe("warn");
  });

  it("maps bank-needed action events to warning copy", () => {
    const card = eventToCard({
      id: "event_5",
      type: "WAITING_FOR_BANK",
      kind: "action",
      msg: "Attach a bank account to cash out.",
      at: "2026-06-19T12:00:00.000Z",
    });

    expect(card.title).toBe("Bank account needed");
    expect(card.subtitle).toBe("Attach a bank account to cash out.");
    expect(card.severity).toBe("warn");
  });

  it("maps failed events to bad severity", () => {
    const card = eventToCard({
      id: "event_6",
      type: "FAILED",
      kind: "error",
      reason: "PAYOUT_FAILED",
      at: "2026-06-19T12:00:00.000Z",
    });

    expect(card.title).toBe("Conversion failed");
    expect(card.subtitle).toBe("PAYOUT_FAILED");
    expect(card.severity).toBe("bad");
  });
});
