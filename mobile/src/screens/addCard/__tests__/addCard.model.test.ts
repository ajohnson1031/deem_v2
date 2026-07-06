import { describe, expect, it } from "vitest";

import { createAddCardModel } from "../addCard.model";

describe("createAddCardModel", () => {
  it("creates the SSOT scan-mode contract", () => {
    const model = createAddCardModel({
      type: "OPEN_LOOP",
      brand: "Visa",
      last4: "1234",
      loading: false,
      stage: "idle",
      entryMode: "scan",
    });

    expect(model.title).toBe("Add Card");
    expect(model.entryMode).toBe("scan");
    expect(model.submitLabel).toBe("Scan Card");
    expect(model.scanLabel).toBe("Scan Card");
    expect(model.manualLabel).toBe("Manual Entry");
    expect(model.scanTitle).toBe("Position your card");
    expect(model.scanDescription).toBe("Align the card within the reticle to capture details.");
    expect(model.validation.canSubmit).toBe(true);
  });

  it("creates the manual-entry contract and validates last4", () => {
    const model = createAddCardModel({
      type: "STORE",
      brand: "Amazon",
      last4: "12ab34",
      loading: false,
      stage: "idle",
      entryMode: "manual",
    });

    expect(model.submitLabel).toBe("Check Balance");
    expect(model.cleanedLast4).toBe("1234");
    expect(model.fields.map((field) => field.label)).toEqual([
      "Card Brand",
      "Last 4 Digits",
      "Balance",
    ]);
    expect(model.validation.hasValidLast4).toBe(true);
  });
});
