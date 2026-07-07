import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6 pixel match", () => {
  it("uses 9B6 visual tokens for Home shell and card rhythm", () => {
    expect(source).toContain("@/src/design/tokens/visual");
    expect(source).toContain("visualTokens.screen.background");
    expect(source).toContain("visualTokens.screen.paddingTop");
    expect(source).toContain("visualTokens.cards.heroRadius");
    expect(source).toContain("visualTokens.cards.surfaceRadius");
    expect(source).toContain("visualTokens.cards.actionRadius");
  });

  it("preserves Home SSOT section labels", () => {
    expect(source).toContain("Quick Actions");
    expect(source).toContain("Recent Conversion");
    expect(source).toContain("Conversion in Progress");
    expect(source).toContain("Unable to load some data");
    expect(source).toContain("Loading account…");
  });

  it("keeps quick actions accessible and model-driven", () => {
    expect(source).toContain("HomeQuickActionCard");
    expect(source).toContain("accessibilityLabel={action.label}");
    expect(source).toContain("accessibilityHint={action.description}");
    expect(source).toContain("onQuickAction(action.key)");
  });
});
