import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { createCardsModel } from "@/src/screens/cards";

const scenarioSource = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("Cards Figma 84:65 contract", () => {
  it("anchors Cards to the Figma intermediate-state node", () => {
    const model = createCardsModel();

    expect(model.figmaSsotNode).toBe("84:65");
    expect(model.figmaSsotName).toBe("Cards Screen Intermediate States");
    expect(scenarioSource).toContain('const figmaSsotNode = "84:65"');
    expect(scenarioSource).toContain('type CardsRenderState = "empty" | "populated"');
  });

  it("uses the real card inventory and empty state copy", () => {
    const model = createCardsModel({
      giftCards: [
        { id: "gc_1", brand: "Visa", last4: "1234", balanceCents: 8250 },
        { id: "gc_2", brand: "Best Buy", last4: "3456", balanceCents: 0 },
      ],
    });

    expect(model.inventory.map((card) => [card.brandKey, card.balanceLabel, card.last4])).toEqual([
      ["visa", "$82.50", "1234"],
      ["best-buy", "$0.00", "3456"],
    ]);

    expect(createCardsModel({ giftCards: [] }).empty.title).toBe("No Gift Cards in Wallet");
    expect(model.inventory.find((card) => card.brandKey === "best-buy")?.statusLabel).toBe(
      "Fully converted",
    );
  });

  it("wires the inline stack expand/convert/remove affordances", () => {
    expect(scenarioSource).toContain("function StackCard");
    expect(scenarioSource).toContain('accessibilityLabel="Convert Balance"');
    expect(scenarioSource).toContain('accessibilityLabel="Remove card"');
    expect(scenarioSource).toContain("STACK_CARD_PEEK");
  });
});
