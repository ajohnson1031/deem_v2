import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.8 hero copy cleanup", () => {
  it("removes non-mock balance subtitle and footnote copy from the Home hero", () => {
    const heroStart = source.indexOf("function HomeHeroBalanceCard");
    const quickActionStart = source.indexOf("function HomeQuickActionCard");
    const heroSource = source.slice(heroStart, quickActionStart);

    expect(heroSource).toContain("model.balance.label");
    expect(heroSource).toContain("model.balance.fiatValue");
    expect(heroSource).toContain("model.balance.cryptoValue");
    expect(heroSource).not.toContain("model.balance.subtitle");
    expect(heroSource).not.toContain("model.balance.trendLabel");
  });
});
