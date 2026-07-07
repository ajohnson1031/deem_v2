import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.13 mock copy strictness", () => {
  it("mutes the hero Total Balance label", () => {
    const heroStart = source.indexOf("function HomeHeroBalanceCard");
    const quickActionStart = source.indexOf("function HomeQuickActionCard");
    const heroSource = source.slice(heroStart, quickActionStart);

    expect(heroSource).toContain("model.balance.label");
    expect(heroSource).toContain("color: homeMuted");
    expect(source).toContain("heroLabel");
    expect(source).toContain('fontWeight: "600" as const');
  });

  it("does not render live/model subtitle copy inside the recent conversion card", () => {
    const recentStart = source.indexOf("function HomeRecentConversionCard");
    const exportStart = source.indexOf("export function HomeScenario");
    const recentSource = source.slice(recentStart, exportStart);

    expect(recentSource).not.toContain("model.subtitle");
    expect(recentSource).not.toContain("Cash-out complete");
  });

  it("keeps the mock-backed card metadata and plain text status", () => {
    const recentStart = source.indexOf("function HomeRecentConversionCard");
    const exportStart = source.indexOf("export function HomeScenario");
    const recentSource = source.slice(recentStart, exportStart);

    expect(recentSource).toContain("homeRecentProcessorLabel");
    expect(recentSource).toContain("homeRecentMaskedCardLabel");
    expect(recentSource).toContain("model.statusLabel");
    expect(recentSource).not.toContain("<CheckCircle2");
  });
});
