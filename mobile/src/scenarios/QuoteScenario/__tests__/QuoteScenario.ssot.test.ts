import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const scenarioSource = readFileSync(resolve(__dirname, "../QuoteScenario.tsx"), "utf8");
const storiesSource = readFileSync(resolve(__dirname, "../QuoteScenario.stories.tsx"), "utf8");

describe("QuoteScenario SSOT copy", () => {
  it("uses quote review copy before confirmation", () => {
    expect(scenarioSource).toContain("Your Quote");
    expect(scenarioSource).toContain(
      "Review your estimated XRP amount, fees, and quote timing before continuing.",
    );
    expect(scenarioSource).toContain("Before you continue");
    expect(scenarioSource).toContain("This is an estimate.");
    expect(scenarioSource).toContain("Continue");
  });

  it("keeps quote story labels aligned to the mock", () => {
    expect(storiesSource).toContain("You Receive (est.)");
    expect(storiesSource).toContain("Processing Fee");
    expect(storiesSource).toContain("XRP Network Fee");
    expect(storiesSource).toContain("Exchange Rate");
    expect(storiesSource).toContain("Quote Expires");
  });
});
