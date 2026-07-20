import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario Figma 84:65 landing foundation", () => {
  it("uses the current landing components", () => {
    expect(source).toContain("function CardsHeader");
    expect(source).toContain("function PopulatedCardsView");
    expect(source).toContain("function EmptyCardsView");
    expect(source).toContain("function AddCardRow");
  });

  it("does not depend on removed landing-stack helpers", () => {
    expect(source).not.toContain("CardsLandingStack");
    expect(source).not.toContain("SelectedCardSummary");
    expect(source).not.toContain("LandingHelper");
  });

  it("keeps the Figma node and test id visible to source tests", () => {
    expect(source).toContain('const figmaSsotNode = "84:65"');
    expect(source).toContain('testID="cards-figma-84-65"');
  });
});
