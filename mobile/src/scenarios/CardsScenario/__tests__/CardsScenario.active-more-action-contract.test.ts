import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario active-more-action-contract", () => {
  it("keeps active-card header actions", () => {
    expect(source).toContain("function ActiveCardsHeader");
    expect(source).toContain("Close card details");
    expect(source).toContain("More card actions");
    expect(source).toContain("Ellipsis");
  });

  it("keeps the active header buttons accessible", () => {
    expect(source).toContain("function CircleHeaderButton");
    expect(source).toContain("accessibilityRole");
    expect(source).toContain("accessibilityLabel");
  });
});
