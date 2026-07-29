import { describe, expect, it } from "vitest";

import { createConfirmConversionModel } from "../confirmConversion.model";

describe("createConfirmConversionModel", () => {
  it("creates the SSOT confirm conversion contract", () => {
    const model = createConfirmConversionModel({
      quoteId: "quote-123",
      brand: "Visa",
      last4: "1234",
      amountCents: 7500,
      xrpAmount: "117.83",
      rateLabel: "1 XRP = $0.6667",
      feeLabel: "$3.75",
      loading: false,
      error: null,
    });

    expect(model.title).toBe("Confirm & Convert");
    expect(model.rows).toEqual([
      { label: "Converting", value: "Visa •••• 1234" },
      { label: "Amount", value: "$75.00" },
      { label: "Exchange Rate", value: "1 XRP = $0.6667" },
      { label: "Fee", value: "$3.75" },
      { label: "Destination", value: "XRP Wallet" },
      { label: "You’ll Receive", value: "117.83 XRP", emphasis: true },
    ]);
    expect(model.actions.confirmLabel).toBe("Confirm & Convert");
    expect(model.actions.canConfirm).toBe(true);
  });

  it("falls back to a generic card label when no brand is known", () => {
    const model = createConfirmConversionModel({
      quoteId: "quote-wallet",
      amountCents: 2500,
      xrpAmount: "34.52",
      loading: false,
      error: null,
    });

    expect(model.rows.find((row) => row.label === "Converting")?.value).toBe("Gift Card");
    expect(model.rows.find((row) => row.label === "Destination")?.value).toBe("XRP Wallet");
  });

  it("preserves locked detail row labels", () => {
    const model = createConfirmConversionModel({
      quoteId: "quote-rows",
      brand: "Amazon",
      last4: "7777",
      amountCents: 7500,
      xrpAmount: "117.83",
      loading: false,
      error: null,
    });

    expect(model.rows.map((row) => row.label)).toEqual([
      "Converting",
      "Amount",
      "Exchange Rate",
      "Fee",
      "Destination",
      "You’ll Receive",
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
