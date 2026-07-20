import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario Figma 84:65 pixel contract", () => {
  it("preserves the current Figma Cards view structure", () => {
    expect(source).toContain('const figmaSsotNode = "84:65"');
    expect(source).toContain("Cards Screen Intermediate States");
    expect(source).toContain("type CardsRenderState");
    expect(source).toContain("EmptyCardsView");
    expect(source).toContain("PopulatedCardsView");
    expect(source).toContain("ActiveCardView");
    expect(source).toContain("ExpiredCardView");
  });

  it("uses the current card-list and card-detail building blocks", () => {
    expect(source).toContain("CardsHeader");
    expect(source).toContain("AddCardRow");
    expect(source).toContain("CardFace");
    expect(source).toContain("ActivitySection");
    expect(source).toContain("CardDetails");
  });

  it("does not rely on removed pre-Figma implementation names", () => {
    expect(source).not.toContain("CardsLandingStack");
    expect(source).not.toContain("SelectedCardSummary");
    expect(source).not.toContain("LandingHelper");
  });
});
