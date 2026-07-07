import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.2 hero chart element", () => {
  it("uses a mock-faithful Home hero with chart composition", () => {
    expect(source).toContain("function HomeHeroBalanceCard");
    expect(source).toContain("function HeroChartElement");
    expect(source).toContain("heroChartBars");
    expect(source).toContain("heroChartLineSegments");
    expect(source).toContain("HomeHeroBalanceCard model={model}");
    expect(source).not.toContain("WalletCard");
  });

  it("keeps the hero tokenized while using light-mode financial card colors", () => {
    expect(source).toContain("visualTokens.cards.heroRadius");
    expect(source).toContain("visualTokens.cards.subtleShadow");
    expect(source).toContain("visualTokens.finance.xrpPositive");
    expect(source).toContain("backgroundColor: homeSurface");
    expect(source).toContain("backgroundColor: homeSoftBlue");
  });

  it("preserves the Home balance model tokens", () => {
    expect(source).toContain("model.balance.label");
    expect(source).toContain("model.balance.subtitle");
    expect(source).toContain("model.balance.fiatValue");
    expect(source).toContain("model.balance.cryptoValue");
    expect(source).toContain("model.balance.trendLabel");
  });
});
