import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario active-view-pixel-pass", () => {
  it("keeps active view visual details", () => {
    expect(source).toContain("heroHeight");
    expect(source).toContain("Recent Activity");
    expect(source).toContain("View All");
    expect(source).toContain("Card Details");
  });
});
