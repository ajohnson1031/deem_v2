import { describe, expect, it } from "vitest";

import { createAddCardModel } from "../addCard.model";

describe("createAddCardModel", () => {
  it("creates the SSOT scan-mode contract", () => {
    const model = createAddCardModel({
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
      stage: "idle",
      entryMode: "scan",
    });

    expect(model.title).toBe("Add Card");
    expect(model.subtitle).toBe("Scan a gift card to start a secure balance check.");
    expect(model.entryMode).toBe("scan");
    expect(model.submitLabel).toBe("Scan Card");
    expect(model.scanLabel).toBe("Scan");
    expect(model.manualLabel).toBe("Manual Entry");
    expect(model.scanTitle).toBe("Scan your gift card");
    expect(model.scanDescription).toBe("Align the card within the reticle to capture its details.");
    expect(model.helperText).toBe(
      "Position the full card inside the reticle. Keep the card number and balance area visible.",
    );
    expect(model.balanceTitle).toBe("Balance check");
    expect(model.balanceStatusLabel).toBe("Ready after verification");
    expect(model.balanceValue).toBe("Your available balance will appear after verification.");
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

    expect(model.subtitle).toBe(
      "Enter the card brand and last 4 digits to check its available balance.",
    );
    expect(model.submitLabel).toBe("Check Balance");
    expect(model.cleanedLast4).toBe("1234");
    expect(model.helperText).toBe(
      "We use these details to verify the card before showing a quote.",
    );
    expect(model.typeTitle).toBe("Card type");
    expect(model.detailsTitle).toBe("Enter card details");
    expect(model.fields.map((field) => field.label)).toEqual([
      "Card brand",
      "Last 4 digits",
      "Available balance",
    ]);
    expect(model.typeOptions.map((option) => option.label)).toEqual(["Prepaid", "Retailer"]);
    expect(model.validation.hasValidLast4).toBe(true);
    expect(model.validation.canSubmit).toBe(true);
  });

  it("requires card details only for manual entry", () => {
    const manual = createAddCardModel({
      type: "STORE",
      brand: "",
      last4: "",
      loading: false,
      stage: "idle",
      entryMode: "manual",
    });

    const scan = createAddCardModel({
      type: "STORE",
      brand: "",
      last4: "",
      loading: false,
      stage: "idle",
      entryMode: "scan",
    });

    expect(manual.validation.canSubmit).toBe(false);
    expect(scan.validation.canSubmit).toBe(true);
  });

  it("uses checking balance card copy while verifying", () => {
    const model = createAddCardModel({
      type: "STORE",
      brand: "Amazon",
      last4: "1234",
      loading: true,
      stage: "checking",
      entryMode: "manual",
    });

    expect(model.loadingLabel).toBe("Checking balance…");
    expect(model.submitLabel).toBe("Checking balance…");
    expect(model.balanceStatusLabel).toBe("Checking now");
    expect(model.balanceValue).toBe("We’re verifying the card and checking available balance.");
  });

  it("uses polished idle loading label", () => {
    expect(
      createAddCardModel({
        type: "STORE",
        brand: "Amazon",
        last4: "1234",
        loading: true,
        stage: "idle",
        entryMode: "manual",
      }).loadingLabel,
    ).toBe("Preparing card…");
  });
});
