import { describe, expect, it } from "vitest";

import { createAddCardModel } from "../addCard.model";

describe("createAddCardModel", () => {
  it("creates the SSOT scan-state contract", () => {
    const model = createAddCardModel({
      screenState: "scan",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
    });

    expect(model.title).toBe("Add a Card");
    expect(model.scan.title).toBe("Scan your card");
    expect(model.scan.body).toBe("We’ll find the balance and card details automatically.");
    expect(model.actions.primaryLabel).toBe("Scan Card");
    expect(model.actions.canSubmitPrimary).toBe(true);
    expect(model.actions.showSecondary).toBe(true);
    expect(model.actions.secondaryLabel).toBe("Enter Manually");
  });

  it("creates the scanning-state contract with a cancel action", () => {
    const model = createAddCardModel({
      screenState: "scanning",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
    });

    expect(model.scanning.title).toBe("Analyzing card…");
    expect(model.scanning.body).toBe("Hold steady — this only takes a second.");
    expect(model.actions.primaryLabel).toBe("Cancel");
    expect(model.actions.canSubmitPrimary).toBe(true);
    expect(model.actions.showSecondary).toBe(false);
  });

  it("creates the detected-state contract from the scanned card", () => {
    const model = createAddCardModel({
      screenState: "detected",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
      detectedCard: { brand: "Visa", last4: "4242" },
    });

    expect(model.detected.card).toEqual({ brand: "Visa", last4: "4242" });
    expect(model.detected.badgeLabel).toBe("Card detected");
    expect(model.actions.primaryLabel).toBe("Continue");
    expect(model.actions.canSubmitPrimary).toBe(true);
    expect(model.actions.showSecondary).toBe(false);
  });

  it("creates the scanFailed-state contract with a retry and manual fallback", () => {
    const model = createAddCardModel({
      screenState: "scanFailed",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
    });

    expect(model.scanFailed.title).toBe("Couldn’t read that card");
    expect(model.scanFailed.body).toBe(
      "Try lining it up in better light, or enter the details yourself.",
    );
    expect(model.actions.primaryLabel).toBe("Try Again");
    expect(model.actions.showSecondary).toBe(true);
  });

  it("uses the provided error message when scanFailed", () => {
    const model = createAddCardModel({
      screenState: "scanFailed",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
      errorMessage: "Network timed out.",
    });

    expect(model.scanFailed.body).toBe("Network timed out.");
  });

  it("creates the manual-entry contract with brand + last4 + type fields, and validates last4", () => {
    const model = createAddCardModel({
      screenState: "manual",
      type: "STORE",
      brand: "Amazon",
      last4: "12ab34",
      loading: false,
    });

    expect(model.cleanedLast4).toBe("1234");
    expect(model.manual.typeTitle).toBe("Card type");
    expect(model.manual.typeOptions.map((option) => option.label)).toEqual(["Prepaid", "Retailer"]);
    expect(model.manual.fields.map((field) => field.label)).toEqual([
      "Card brand",
      "Last 4 digits",
    ]);
    expect(model.manual.fields.map((field) => field.key)).toEqual(["brand", "last4"]);
    expect(model.validation.hasBrand).toBe(true);
    expect(model.validation.hasValidLast4).toBe(true);
    expect(model.validation.canSubmitManual).toBe(true);
    expect(model.actions.primaryLabel).toBe("Continue");
    expect(model.actions.canSubmitPrimary).toBe(true);
    expect(model.actions.showSecondary).toBe(false);
  });

  it("requires brand and a valid last4 before manual entry can submit", () => {
    const empty = createAddCardModel({
      screenState: "manual",
      type: "STORE",
      brand: "",
      last4: "",
      loading: false,
    });

    expect(empty.validation.hasBrand).toBe(false);
    expect(empty.validation.hasValidLast4).toBe(false);
    expect(empty.validation.canSubmitManual).toBe(false);
    expect(empty.actions.canSubmitPrimary).toBe(false);
  });

  it("creates the balanceReady-state contract with masked card and formatted value", () => {
    const model = createAddCardModel({
      screenState: "balanceReady",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
      detectedCard: { brand: "Visa", last4: "4242" },
      balanceCents: 12345,
    });

    expect(model.balanceReady.title).toBe("Available Balance");
    expect(model.balanceReady.maskedLabel).toBe("Visa •••• 4242");
    expect(model.balanceReady.valueLabel).toBe("$123.45");
    expect(model.actions.primaryLabel).toBe("Continue to Quote");
    expect(model.actions.showSecondary).toBe(false);
  });

  it("creates the balanceFailed-state contract with a retry and manual fallback", () => {
    const model = createAddCardModel({
      screenState: "balanceFailed",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
    });

    expect(model.balanceFailed.title).toBe("Couldn’t verify this card");
    expect(model.balanceFailed.body).toBe(
      "The balance couldn’t be confirmed. Double-check the details, or try a different card.",
    );
    expect(model.actions.primaryLabel).toBe("Try Again");
    expect(model.actions.showSecondary).toBe(true);
  });

  it("uses checking-balance copy while loading in detected/manual states", () => {
    const detected = createAddCardModel({
      screenState: "detected",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: true,
      detectedCard: { brand: "Visa", last4: "4242" },
    });

    const manual = createAddCardModel({
      screenState: "manual",
      type: "STORE",
      brand: "Amazon",
      last4: "1234",
      loading: true,
    });

    expect(detected.actions.primaryLabel).toBe("Checking balance…");
    expect(manual.actions.primaryLabel).toBe("Checking balance…");
  });

  it("uses retrying copy while loading in scanFailed/balanceFailed states", () => {
    const scanFailed = createAddCardModel({
      screenState: "scanFailed",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: true,
    });

    const balanceFailed = createAddCardModel({
      screenState: "balanceFailed",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: true,
    });

    expect(scanFailed.actions.primaryLabel).toBe("Retrying…");
    expect(balanceFailed.actions.primaryLabel).toBe("Retrying…");
  });

  it("creates the alreadyLinked-state contract with View Card and Try Different Card actions", () => {
    const fromScan = createAddCardModel({
      screenState: "alreadyLinked",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
      detectedCard: { brand: "Visa", last4: "4242" },
    });

    expect(fromScan.alreadyLinked.title).toBe("This card is already added");
    expect(fromScan.alreadyLinked.body).toBe("Visa •••• 4242 is already in My Cards.");
    expect(fromScan.actions.primaryLabel).toBe("View Card");
    expect(fromScan.actions.secondaryLabel).toBe("Try Different Card");
    expect(fromScan.actions.showSecondary).toBe(true);
    expect(fromScan.actions.canSubmitPrimary).toBe(true);

    const fromManual = createAddCardModel({
      screenState: "alreadyLinked",
      type: "STORE",
      brand: "Amazon",
      last4: "5678",
      loading: false,
    });

    expect(fromManual.alreadyLinked.body).toBe("Amazon •••• 5678 is already in My Cards.");
  });
});
