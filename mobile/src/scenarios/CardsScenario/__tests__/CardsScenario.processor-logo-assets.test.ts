import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { createCardsModel } from "@/src/screens/cards";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario brand rendering contract", () => {
  it("keeps the four mock brands in the Cards model", () => {
    const model = createCardsModel();

    expect(model.inventory.map((card) => card.brandKey)).toEqual([
      "visa",
      "amazon",
      "target",
      "best-buy",
    ]);

    expect(model.inventory.map((card) => card.brand)).toEqual([
      "Visa",
      "Amazon",
      "Target",
      "Best Buy",
    ]);
  });

  it("keeps brand-specific card-face rendering in source", () => {
    expect(source).toContain("function BrandLogo");
    expect(source).toContain('brand === "visa"');
    expect(source).toContain('brand === "amazon"');
    expect(source).toContain('brand === "target"');
    expect(source).toContain("BEST");
    expect(source).toContain("BUY");
  });

  it("keeps expired / zero-balance Best Buy behavior explicit", () => {
    const bestBuy = createCardsModel().inventory.find((card) => card.brandKey === "best-buy");

    expect(bestBuy?.canConvert).toBe(false);
    expect(bestBuy?.statusLabel).toBe("Expired");
    expect(bestBuy?.balanceLabel).toBe("$0.00");
    expect(source).toContain("Unavailable");
    expect(source).toContain("This card has expired and has a");
  });
});
