import { describe, expect, it } from "vitest";

import { createBankLinkModel } from "../bankLink.model";

describe("createBankLinkModel", () => {
  it("creates the default Link Bank SSOT contract", () => {
    const model = createBankLinkModel({
      conversionId: null,
      returnToQuote: null,
      linkToken: "link-token",
      loadingStart: false,
      loadingComplete: false,
      completed: false,
    });

    expect(model.title).toBe("Link Bank");
    expect(model.context).toBe("default");
    expect(model.hero.value).toBe("Link Bank");
    expect(model.provider.title).toBe("Connect securely");
    expect(model.assurances.rows.map((row) => row.title)).toEqual([
      "Read-only connection",
      "Credentials stay private",
      "Fast payout setup",
    ]);
    expect(model.actions.canComplete).toBe(true);
    expect(model.actions.canCancel).toBe(true);
  });

  it("creates conversion resume warning state", () => {
    const model = createBankLinkModel({
      conversionId: "conversion-123",
      returnToQuote: null,
      linkToken: null,
      loadingStart: false,
      loadingComplete: false,
      completed: false,
    });

    expect(model.context).toBe("conversion");
    expect(model.hero.value).toBe("Bank required");
    expect(model.banners.find((banner) => banner.title === "Payout paused")).toBeTruthy();
    expect(model.actions.canComplete).toBe(false);
  });
});
