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
    expect(scenarioSource).toContain(
      'type CardsRenderState = "empty" | "populated" | "active" | "expired"',
    );
  });

  it("uses the Figma card inventory and empty state copy", () => {
    const model = createCardsModel();

    expect(model.inventory.map((card) => [card.brandKey, card.balanceLabel, card.last4])).toEqual([
      ["visa", "$82.50", "1234"],
      ["amazon", "$41.00", "5678"],
      ["target", "$25.00", "9012"],
      ["best-buy", "$0.00", "3456"],
    ]);

    expect(createCardsModel({ showEmpty: true }).empty.title).toBe("No Gift Cards in Wallet");
    expect(model.inventory.find((card) => card.brandKey === "best-buy")?.statusLabel).toBe(
      "Expired",
    );
  });

  it("wires active conversion affordance with arrow-left-right", () => {
    expect(scenarioSource).toContain("ArrowLeftRight");
    expect(scenarioSource).toContain("Convert Balance");
    expect(scenarioSource).toContain("Unavailable");
    expect(scenarioSource).toContain("This card has expired and has a");
  });
});
