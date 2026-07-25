import { describe, expect, it } from "vitest";

import { createBankLinkModel } from "../bankLink.model";

describe("createBankLinkModel", () => {
  it("creates the default Link Bank SSOT contract", () => {
    const model = createBankLinkModel({
      conversionId: null,
      returnToQuote: null,
      linkToken: "link-token",
      step: "consent",
      loadingStart: false,
      loadingComplete: false,
    });

    expect(model.title).toBe("Link Your Bank");
    expect(model.context).toBe("default");
    expect(model.continueLabel).toBe("Complete link");
    expect(model.features.map((feature) => feature.title)).toEqual(["Secure", "Private", "Fast"]);
    expect(model.actions.canContinue).toBe(true);
  });

  it("creates conversion resume warning state", () => {
    const model = createBankLinkModel({
      conversionId: "conversion-123",
      returnToQuote: null,
      linkToken: null,
      step: "consent",
      loadingStart: false,
      loadingComplete: false,
    });

    expect(model.context).toBe("conversion");
    expect(model.continueLabel).toBe("Link bank and resume payout");
    expect(model.banners.find((banner) => banner.title === "Payout paused")).toBeTruthy();
    expect(model.actions.canContinue).toBe(false);
  });

  it("exposes the institution list for the select step", () => {
    const model = createBankLinkModel({
      conversionId: null,
      returnToQuote: null,
      linkToken: "link-token",
      step: "select",
      loadingStart: false,
      loadingComplete: false,
    });

    expect(model.step).toBe("select");
    expect(model.select.institutions.map((institution) => institution.name)).toEqual([
      "Chase",
      "Wells Fargo",
      "Bank of America",
      "Capital One",
    ]);
  });

  it("surfaces the linked account on the success step", () => {
    const model = createBankLinkModel({
      conversionId: null,
      returnToQuote: null,
      linkToken: "link-token",
      step: "success",
      loadingStart: false,
      loadingComplete: false,
      linkedAccount: { provider: "Chase", masked: "•••• 4321", isPrimary: true },
    });

    expect(model.step).toBe("success");
    expect(model.success.title).toBe("Bank linked successfully");
    expect(model.linkedAccount).toEqual({
      provider: "Chase",
      masked: "•••• 4321",
      isPrimary: true,
    });
  });
});
