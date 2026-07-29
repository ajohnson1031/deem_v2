import { describe, expect, it } from "vitest";

import { createQuoteConfirmModel } from "../quoteConfirm.model";

const quote = {
  quote: {
    id: "quote-123",
    inputCents: 7500,
    outputXrp: 117.83,
  },
  ui: {
    feeLabel: "$1.99",
    rateLabel: "1 USD = 1.5 XRP",
  },
};

describe("createQuoteConfirmModel", () => {
  it("creates the SSOT quote contract", () => {
    const model = createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      brand: "Visa",
      last4: "1234",
      amountUsd: "75.00",
      amountCents: 7500,
      maxAmountCents: 8250,
      quote,
      quoteError: null,
      loadingQuote: false,
    });

    expect(model.title).toBe("Quote");
    expect(model.card.name).toBe("Visa •••• 1234");
    expect(model.card.availableLabel).toBe("Available: $82.50");
    expect(model.rows.map((row) => row.label)).toEqual(["Exchange Rate", "Fee", "You’ll Receive"]);
    expect(model.rows.find((row) => row.label === "Fee")?.value).toBe("$1.99");
    expect(model.rows.find((row) => row.label === "Exchange Rate")?.value).toBe("1 USD = 1.5 XRP");
    expect(model.rows.find((row) => row.label === "You’ll Receive")?.value).toBe("117.83 XRP");
    expect(model.actions.primaryLabel).toBe("Review & Convert");
    expect(model.actions.canConfirm).toBe(true);
  });

  it("falls back to a generic card name when no brand is known", () => {
    const model = createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      amountUsd: "25.00",
      amountCents: 2500,
      quote: null,
      quoteError: null,
      loadingQuote: false,
    });

    expect(model.card.name).toBe("Gift Card");
  });

  it("shows quote loading and error banner states", () => {
    const model = createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      amountUsd: "75.00",
      amountCents: 7500,
      maxAmountCents: 8250,
      quote: null,
      quoteError: { title: "Amount too low", message: "Must meet the minimum quote amount." },
      loadingQuote: true,
    });

    expect(model.actions.primaryLabel).toBe("Getting Quote…");
    expect(model.actions.canConfirm).toBe(false);
    expect(model.banners.map((banner) => banner.title)).toEqual(["Amount too low"]);
  });

  it("omits percent options when no max amount is known", () => {
    const model = createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      amountUsd: "75.00",
      amountCents: 7500,
      quote: null,
      quoteError: null,
      loadingQuote: false,
    });

    expect(model.amount.percentOptions).toEqual([]);
  });

  it("computes 25/50/75/Max percent options against the card's real balance", () => {
    const model = createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      amountUsd: "82.50",
      amountCents: 8250,
      maxAmountCents: 8250,
      quote: null,
      quoteError: null,
      loadingQuote: false,
    });

    expect(model.amount.percentOptions).toEqual([
      { label: "25%", cents: 2063, selected: false },
      { label: "50%", cents: 4125, selected: false },
      { label: "75%", cents: 6188, selected: false },
      { label: "Max", cents: 8250, selected: true },
    ]);
  });

  it("blocks a $0 amount with an inline validation message", () => {
    const model = createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      amountUsd: "0.00",
      amountCents: 0,
      maxAmountCents: 8250,
      quote: null,
      quoteError: null,
      loadingQuote: false,
    });

    expect(model.amount.validationMessage).toBe("Enter an amount greater than $0.");
    expect(model.actions.canConfirm).toBe(false);
  });

  it("blocks an amount above the card's real balance", () => {
    const model = createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      amountUsd: "100.00",
      amountCents: 10000,
      maxAmountCents: 8250,
      quote: null,
      quoteError: null,
      loadingQuote: false,
    });

    expect(model.amount.validationMessage).toBe("Amount exceeds this card’s balance.");
    expect(model.actions.canConfirm).toBe(false);
  });

  it("requires an actual quote before allowing confirm, even with a valid amount", () => {
    const model = createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      amountUsd: "82.50",
      amountCents: 8250,
      maxAmountCents: 8250,
      quote: null,
      quoteError: null,
      loadingQuote: false,
    });

    expect(model.amount.validationMessage).toBeNull();
    expect(model.actions.canConfirm).toBe(false);
  });
});
