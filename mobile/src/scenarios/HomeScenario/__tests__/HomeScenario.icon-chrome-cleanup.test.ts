import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.6 icon chrome cleanup", () => {
  it("removes the unexplained hero top-right card icon", () => {
    const heroStart = source.indexOf("function HomeHeroBalanceCard");
    const quickActionStart = source.indexOf("function HomeQuickActionCard");
    const heroSource = source.slice(heroStart, quickActionStart);

    expect(heroSource).not.toContain("<CreditCard");
    expect(heroSource).not.toContain("right: 22");
    expect(heroSource).not.toContain("top: 18");
  });

  it("keeps quick action lucide icons but removes the icon bubble chrome", () => {
    const quickActionStart = source.indexOf("function HomeQuickActionCard");
    const recentStart = source.indexOf("function HomeRecentConversionCard");
    const quickActionSource = source.slice(quickActionStart, recentStart);

    expect(quickActionSource).toContain("quickActionIcon(action)");
    expect(quickActionSource).toContain("width: quickActionIconSize");
    expect(quickActionSource).not.toContain('backgroundColor: "#F8FAFC"');
    expect(quickActionSource).not.toContain('borderColor: "rgba(226,232,240,0.78)"');
  });

  it("keeps the recent conversion provider treatment separate", () => {
    expect(source).toContain("function HomeRecentConversionCard");
    expect(source).toContain("homeRecentProcessorLabel");
    expect(source).toContain("homeRecentMaskedCardLabel");
    expect(source).toContain("model.statusLabel");
  });
});
