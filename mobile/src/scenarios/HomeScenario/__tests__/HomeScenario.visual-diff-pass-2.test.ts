import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6 visual diff pass 2", () => {
  it("keeps the pass-2 Home shell compact and token-driven under sticky headers", () => {
    expect(source).toContain('import { useScreenStickyHeader } from "@/src/layout";');
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain("paddingTop: 0");
    expect(source).toContain("backgroundColor: visualTokens.screen.background");
  });

  it("locks the pass-2 header and responsive hero sizing adjustments", () => {
    expect(source).toContain("model.greeting.eyebrow");
    expect(source).toContain("model.greeting.title");
    expect(source).toContain("model.greeting.avatarLabel");
    expect(source).toContain("heroMinHeight = 178");
  });

  it("locks the pass-2 quick action density adjustments", () => {
    expect(source).toContain("quickActionMinHeight = 74");
    expect(source).toContain("quickActionIconSize = 25");
    expect(source).toContain("HomeQuickActionCard");
  });

  it("preserves Home SSOT labels and model-driven content", () => {
    expect(source).toContain("Recent Conversion");
    expect(source).toContain("Conversion in Progress");
    expect(source).toContain("model.recentConversion");
    expect(source).toContain("model.inProgressConversion");
  });
});
