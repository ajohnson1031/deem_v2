import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario Figma 84:65 mock strictness", () => {
  it("keeps mock-only Figma data in the scenario instead of live drift labels", () => {
    expect(source).toContain("Cards Screen Intermediate States");
    expect(source).toContain("No Gift Cards in Wallet");
    expect(source).toContain("Convert Balance");
    expect(source).toContain("Unavailable");
  });

  it("keeps the current card-state names explicit", () => {
    expect(source).toContain('"empty" | "populated" | "active" | "expired"');
    expect(source).toContain('renderState === "empty"');
    expect(source).toContain('renderState === "expired"');
    expect(source).toContain('renderState === "active"');
  });
});
