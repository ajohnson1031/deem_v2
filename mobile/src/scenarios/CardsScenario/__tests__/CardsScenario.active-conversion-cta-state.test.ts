import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario active-conversion-cta-state", () => {
  it("keeps the active conversion CTA in the active card view", () => {
    expect(source).toContain("function ActiveCardView");
    expect(source).toContain('accessibilityLabel="Convert Balance"');
    expect(source).toContain("Convert Balance");
    expect(source).toContain("ArrowLeftRight");
  });

  it("keeps expired cards unable to convert", () => {
    expect(source).toContain("function ExpiredCardView");
    expect(source).toContain("Unavailable");
    expect(source).toContain("This card has expired and has a");
  });
});
