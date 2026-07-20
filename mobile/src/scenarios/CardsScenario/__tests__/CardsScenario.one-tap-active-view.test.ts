import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario one-tap-active-view", () => {
  it("keeps one-tap active view state transition", () => {
    expect(source).toContain("function openCard");
    expect(source).toContain("setSelectedCardId(card.id)");
    expect(source).toContain("setIsActive(true)");
    expect(source).toContain('renderState === "active"');
  });
});
