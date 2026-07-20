import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario all-faces-populated", () => {
  it("keeps all populated card face brands", () => {
    expect(source).toContain("function CardFace");
    expect(source).toContain("function BrandLogo");
    expect(source).toContain('brand === "visa"');
    expect(source).toContain('brand === "amazon"');
    expect(source).toContain('brand === "target"');
    expect(source).toContain("BEST");
    expect(source).toContain("BUY");
  });

  it("keeps populated list rendering", () => {
    expect(source).toContain("function PopulatedCardsView");
    expect(source).toContain("cards.map");
    expect(source).toContain("onSelect(card)");
  });
});
