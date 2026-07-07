import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9 visual diff pass 2", () => {
  it("keeps the pass-2 Home shell compact and token-driven", () => {
    expect(source).toContain("@/src/design/tokens/visual");
    expect(source).toContain("visualTokens.screen.background");
    expect(source).toContain("const homeTopPadding = visualTokens.screen.paddingTop - 6");
    expect(source).toContain("paddingTop: homeTopPadding");
    expect(source).toContain('gap="md"');
  });

  it("locks the pass-2 header and responsive hero sizing adjustments", () => {
    expect(source).toContain("const avatarSize = 48");
    expect(source).toContain("const heroMinHeight = 178");
    expect(source).toContain("borderRadius: avatarSize / 2");
    expect(source).toContain("minHeight: heroMinHeight");
  });

  it("locks the pass-2 quick action density adjustments", () => {
    expect(source).toContain("const quickActionMinHeight = 74");
    expect(source).toContain("const quickActionIconSize = 25");
    expect(source).toContain("actionLabel");
    expect(source).toContain("numberOfLines={1}");
  });

  it("preserves Home SSOT labels and model-driven content", () => {
    expect(source).toContain("Quick Actions");
    expect(source).toContain("Recent Conversion");
    expect(source).toContain("Conversion in Progress");
    expect(source).toContain("Unable to load some data");
    expect(source).toContain("Loading account…");
    expect(source).toContain("model.quickActions.map");
    expect(source).toContain("model.recentConversion");
    expect(source).toContain("model.inProgressConversion");
  });
});
