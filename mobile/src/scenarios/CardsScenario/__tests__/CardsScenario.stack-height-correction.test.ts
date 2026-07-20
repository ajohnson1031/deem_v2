import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario Figma 84:65 responsive sizing", () => {
  it("uses responsive card metrics instead of the removed overlapping stack constants", () => {
    expect(source).toContain("function useCardsMetrics");
    expect(source).toContain("contentWidth");
    expect(source).toContain("cardHeight");
    expect(source).toContain("heroHeight");
  });

  it("does not rely on the removed landing stack height implementation", () => {
    expect(source).not.toContain("stackCardHeight");
    expect(source).not.toContain("stackCardOverlap");
    expect(source).not.toContain("CardsLandingStack");
  });
});
