import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const scenarioSource = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("Cards landing foundation body contract", () => {
  it("keeps CardsScenario anchored to the current Figma Cards screen contract", () => {
    expect(scenarioSource).toContain("84:65");
    expect(scenarioSource).toContain("Cards Screen Intermediate States");
    expect(scenarioSource).toContain("cards-figma-84-65");
  });

  it("keeps CardsScenario focused on renderable card body states", () => {
    expect(scenarioSource).toContain("EmptyCardsView");
    expect(scenarioSource).toContain("PopulatedCardsView");
    expect(scenarioSource).toContain("ActiveCardView");
    expect(scenarioSource).toContain("ExpiredCardView");
  });

  it("keeps body CTAs and detail controls available", () => {
    expect(scenarioSource).toContain("Add a Gift Card");
    expect(scenarioSource).toContain("Convert Balance");
    expect(scenarioSource).toContain("Close card details");
    expect(scenarioSource).toContain("More card actions");
  });

  it("does not depend on removed pre-Figma landing helpers", () => {
    expect(scenarioSource).not.toContain("CardsLandingStack");
    expect(scenarioSource).not.toContain("SelectedCardSummary");
    expect(scenarioSource).not.toContain("LandingHelper");
  });
});
