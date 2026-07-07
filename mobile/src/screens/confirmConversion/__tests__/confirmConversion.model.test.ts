import { describe, expect, it } from "vitest";

import { createConfirmConversionModel } from "../confirmConversion.model";

describe("createConfirmConversionModel", () => {
  it("creates the SSOT confirm conversion contract", () => {
    const model = createConfirmConversionModel({
      quoteId: "quote-123",
      giftCardId: "gift-card-123",
      amountCents: 7500,
      xrpAmount: "117.83",
      bankLabel: "Chase Checking",
      loading: false,
      error: null,
    });

    expect(model.title).toBe("Confirm Conversion");
    expect(model.subtitle).toBe("This is the final review before your card is converted.");
    expect(model.hero.fromLabel).toBe("Pay with");
    expect(model.hero.fromValue).toBe("Gift Card gift-card-123");
    expect(model.hero.toLabel).toBe("Receive");
    expect(model.hero.toValue).toBe("117.83 XRP → Chase Checking");
    expect(model.hero.etaLabel).toBe("ETA 3–5 minutes");
    expect(model.hero.warningTitle).toBe("Final action");
    expect(model.hero.warningDescription).toBe(
      "After you tap Confirm & Convert, Deem will start the conversion using this quote.",
    );
    expect(model.actions.confirmLabel).toBe("Confirm & Convert");
    expect(model.actions.canConfirm).toBe(true);
  });

  it("supports wallet-only confirmation when no bank is selected", () => {
    const model = createConfirmConversionModel({
      quoteId: "quote-wallet",
      giftCardId: "gift-card-wallet",
      amountCents: 2500,
      xrpAmount: "34.515",
      bankLabel: null,
      loading: false,
      error: null,
    });

    expect(model.hero.toLabel).toBe("Receive");
    expect(model.hero.toValue).toBe("34.515 XRP");
    expect(model.rows.find((row) => row.label === "Destination")?.value).toBe("XRP Wallet");
  });

  it("preserves locked detail row labels", () => {
    const model = createConfirmConversionModel({
      quoteId: "quote-rows",
      giftCardId: "gift-card-rows",
      amountCents: 7500,
      xrpAmount: "117.83",
      bankLabel: "Chase Checking",
      loading: false,
      error: null,
    });

    expect(model.rows.map((row) => row.label)).toEqual([
      "Card Value",
      "You Receive",
      "Destination",
      "Quote ID",
    ]);
  });

  it("disables confirm when quote is missing or loading", () => {
    const missingQuote = createConfirmConversionModel({
      quoteId: "",
      amountCents: 7500,
      xrpAmount: "117.83",
      loading: false,
      error: null,
    });

    expect(missingQuote.actions.canConfirm).toBe(false);

    const loading = createConfirmConversionModel({
      quoteId: "quote-loading",
      amountCents: 7500,
      xrpAmount: "117.83",
      loading: true,
      error: null,
    });

    expect(loading.actions.confirmLabel).toBe("Starting Conversion…");
    expect(loading.actions.canConfirm).toBe(false);
  });
});
