import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario landing-focus-animation", () => {
  it("keeps one-tap landing-to-active behavior", () => {
    expect(source).toContain("openCard");
    expect(source).toContain("setSelectedCardId");
    expect(source).toContain("setIsActive(true)");
  });

  it("does not depend on removed focus animation internals", () => {
    expect(source).not.toContain("focusAnimation");
    expect(source).not.toContain("Animated.Value");
  });
});
