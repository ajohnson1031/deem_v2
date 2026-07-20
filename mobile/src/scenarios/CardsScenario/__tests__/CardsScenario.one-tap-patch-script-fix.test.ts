import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario one-tap-patch-script-fix", () => {
  it("keeps the one-tap active view source patch result", () => {
    expect(source).toContain("openCard");
    expect(source).toContain("closeCard");
    expect(source).toContain("ActiveCardView");
    expect(source).toContain("ExpiredCardView");
  });
});
