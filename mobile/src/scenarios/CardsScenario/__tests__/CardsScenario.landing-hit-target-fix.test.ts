import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario landing-hit-target-fix", () => {
  it("keeps add-card and card-face hit targets pressable", () => {
    expect(source).toContain("function AddCardRow");
    expect(source).toContain('accessibilityLabel="Add a Gift Card"');
    expect(source).toContain("onPress={onPress}");
    expect(source).toContain('accessibilityRole="button"');
  });
});
