import { describe, expect, it } from "vitest";

import { createQuoteConfirmModel } from "../quoteConfirm.model";

const quote = {
  quote: {
    xrpAmount: 117.83,
    feeCents: 199,
    netCents: 7301,
  },
};

const banks = [{ id: "bank-1", displayLabel: "Chase Checking", masked: "4321" }];

describe("createQuoteConfirmModel", () => {
  it("creates the SSOT quote contract", () => {
    const model = createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      amountUsd: "75.00",
      amountCents: 7500,
      quote,
      quoteError: null,
      banks,
      selectedBankId: "bank-1",
      banksLoading: false,
      loadingQuote: false,
      loadingConvert: false,
      showBankLinkedBanner: false,
    });

    expect(model.title).toBe("Your Quote");
    expect(model.receive.label).toBe("You Receive (est.)");
    expect(model.receive.value).toBe("117.83 XRP");
    expect(model.rows.map((row) => row.label)).toEqual([
      "Exchange Rate",
      "Processing Fee",
      "Net Receive",
    ]);
    expect(model.rows.find((row) => row.label === "Processing Fee")?.value).toBe("$1.99");
    expect(model.rows.find((row) => row.label === "Net Receive")?.value).toBe("$73.01");
    expect(model.actions.confirmLabel).toBe("Continue");
    expect(model.bank.selectedOption?.label).toBe("Chase Checking");
  });

  it("shows quote loading and bank-linked states", () => {
    const model = createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      amountUsd: "75.00",
      amountCents: 7500,
      quote: null,
      quoteError: { title: "KYC required", message: "Verify before continuing." },
      banks: [],
      selectedBankId: null,
      banksLoading: true,
      loadingQuote: true,
      loadingConvert: false,
      showBankLinkedBanner: true,
    });

    expect(model.actions.getQuoteLabel).toBe("Getting Quote…");
    expect(model.actions.confirmLabel).toBe("Continue");
    expect(model.actions.backDisabled).toBe(true);
    expect(model.banners.map((banner) => banner.title)).toEqual(["Bank linked", "KYC required"]);
  });

  it("omits percent options when no max amount is known", () => {
    const model = createQuoteConfirmModel({
      giftCardId: "gift-card-123",
      amountUsd: "75.00",
      amountCents: 7500,
      quote: null,
      quoteError: null,
      banks: [],
      selectedBankId: null,
      banksLoading: false,
      loadingQuote: false,
      loadingConvert: false,
      showBankLinkedBanner: false,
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
      banks: [],
      selectedBankId: null,
      banksLoading: false,
      loadingQuote: false,
      loadingConvert: false,
      showBankLinkedBanner: false,
    });

    expect(model.amount.percentOptions).toEqual([
      { label: "25%", cents: 2063, selected: false },
      { label: "50%", cents: 4125, selected: false },
      { label: "75%", cents: 6188, selected: false },
      { label: "Max", cents: 8250, selected: true },
    ]);
  });
});
