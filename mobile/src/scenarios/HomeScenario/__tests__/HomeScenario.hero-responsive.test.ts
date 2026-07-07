import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.4 hero responsive fix", () => {
  it("keeps the chart as a contained accent instead of squeezing the text column", () => {
    expect(source).toContain("const heroMinHeight = 184");
    expect(source).toContain('position: "absolute"');
    expect(source).toContain("right: 22");
    expect(source).toContain("bottom: 24");
    expect(source).toContain('maxWidth: "64%"');
  });

  it("keeps the balance value in a text-priority stack", () => {
    expect(source).toContain("HomeHeroBalanceCard");
    expect(source).toContain("HeroChartElement");
    expect(source).toContain("model.balance.fiatValue");
    expect(source).toContain("fontSize: 42");
    expect(source).toContain("lineHeight: 48");
  });
});
