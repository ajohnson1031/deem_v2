import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario pixel contract", () => {
  it("uses 9B6 visual tokens for Home shell and sticky header", () => {
    expect(source).toContain('import { useScreenStickyHeader } from "@/src/layout";');
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain("backgroundColor: visualTokens.screen.background");
    expect(source).toContain("paddingTop: 0");
  });

  it("preserves Home greeting and avatar chrome in the sticky layer", () => {
    expect(source).toContain("model.greeting.eyebrow");
    expect(source).toContain("model.greeting.title");
    expect(source).toContain("model.greeting.avatarLabel");
    expect(source).toContain("avatarSize");
  });

  it("keeps hero and quick actions model-driven", () => {
    expect(source).toContain("HomeHeroBalanceCard");
    expect(source).toContain("HomeQuickActionCard");
    expect(source).toContain("model.quickActions.map");
    expect(source).toContain("onQuickAction(action.key)");
  });

  it("preserves Home activity/conversion sections", () => {
    expect(source).toContain("Recent Conversion");
    expect(source).toContain("Conversion in Progress");
    expect(source).toContain("model.recentConversion");
    expect(source).toContain("model.inProgressConversion");
  });
});
