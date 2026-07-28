import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { createCardsModel } from "@/src/screens/cards";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

const FOUR_BRAND_CARDS = [
  { id: "gc_1", brand: "Visa", last4: "1234", balanceCents: 8250 },
  { id: "gc_2", brand: "Amazon", last4: "5678", balanceCents: 4100 },
  { id: "gc_3", brand: "Target", last4: "9012", balanceCents: 2500 },
  { id: "gc_4", brand: "Best Buy", last4: "3456", balanceCents: 0 },
];

describe("CardsScenario brand rendering contract", () => {
  it("maps known brand names to their dedicated brandKey", () => {
    const model = createCardsModel({ giftCards: FOUR_BRAND_CARDS });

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

  it("falls back unrecognized brands to a generic brandKey", () => {
    const model = createCardsModel({
      giftCards: [{ id: "gc_5", brand: "Chase", last4: "7743", balanceCents: 5000 }],
    });

    expect(model.inventory[0]?.brandKey).toBe("generic");
    expect(model.inventory[0]?.brand).toBe("Chase");
  });

  it("keeps brand-specific card-face rendering in source", () => {
    expect(source).toContain("function BrandLogo");
    expect(source).toContain('brand === "visa"');
    expect(source).toContain('brand === "amazon"');
    expect(source).toContain('brand === "target"');
    expect(source).toContain("BEST");
    expect(source).toContain("BUY");
  });

  it("keeps zero-balance behavior explicit for any brand", () => {
    const bestBuy = createCardsModel({ giftCards: FOUR_BRAND_CARDS }).inventory.find(
      (card) => card.brandKey === "best-buy",
    );

    expect(bestBuy?.canConvert).toBe(false);
    expect(bestBuy?.statusLabel).toBe("Fully converted");
    expect(bestBuy?.balanceLabel).toBe("$0.00");
    expect(source).toContain('card.canConvert ? "Remove" : "Remove Card"');
  });
});
