import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario active-view-foundation", () => {
  it("keeps active view sections", () => {
    expect(source).toContain("function ActiveCardView");
    expect(source).toContain("ActiveCardsHeader");
    expect(source).toContain("CardFace");
    expect(source).toContain("ActivitySection");
    expect(source).toContain("CardDetails");
  });
});
