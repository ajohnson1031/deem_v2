import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario visual diff pass 2 Figma 84:65", () => {
  it("keeps the current visual pass components", () => {
    expect(source).toContain("CardFace");
    expect(source).toContain("BrandLogo");
    expect(source).toContain("ActivitySection");
    expect(source).toContain("CardDetails");
  });

  it("keeps active and expired details distinct", () => {
    expect(source).toContain("ActiveCardView");
    expect(source).toContain("ExpiredCardView");
    expect(source).toContain("This card has expired and has a");
    expect(source).toContain("zero balance");
  });
});
