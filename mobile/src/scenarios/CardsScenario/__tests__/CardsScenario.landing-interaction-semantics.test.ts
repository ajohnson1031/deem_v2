import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario Figma 84:65 interaction semantics", () => {
  it("opens card details from the populated card list", () => {
    expect(source).toContain("function PopulatedCardsView");
    expect(source).toContain("onSelect");
    expect(source).toContain("openCard");
    expect(source).toContain("setIsActive(true)");
  });

  it("keeps Add Card wired as a CTA rather than a tab", () => {
    expect(source).toContain("function AddCardRow");
    expect(source).toContain('onAction("addCard")');
    expect(source).toContain("Add a Gift Card");
  });

  it("keeps active card close behavior explicit", () => {
    expect(source).toContain("function ActiveCardsHeader");
    expect(source).toContain("closeCard");
    expect(source).toContain("setIsActive(false)");
  });
});
