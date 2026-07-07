import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../ActivityScenario.tsx"), "utf8");

describe("ActivityScenario 9B6 pixel match", () => {
  it("uses 9B6 visual tokens for Activity shell and surfaces", () => {
    expect(source).toContain("@/src/design/tokens/visual");
    expect(source).toContain("visualTokens.screen.background");
    expect(source).toContain("visualTokens.screen.paddingTop");
    expect(source).toContain("visualTokens.cards.surfaceRadius");
    expect(source).toContain("visualTokens.cards.compactRadius");
    expect(source).toContain("visualTokens.cards.subtleShadow");
  });

  it("preserves Activity SSOT labels and recovery states", () => {
    expect(source).toContain("model.title");
    expect(source).toContain("Unable to load activity");
    expect(source).toContain("Retry");
    expect(source).toContain("Loading activity…");
    expect(source).toContain("Add Card");
  });

  it("keeps Activity grouped and model-driven", () => {
    expect(source).toContain("model.filters.map");
    expect(source).toContain("model.activityGroups.map");
    expect(source).toContain("group.label");
    expect(source).toContain("group.items.map");
    expect(source).toContain("onOpenActivity(item)");
  });

  it("keeps status and amount hierarchy explicit", () => {
    expect(source).toContain("getAmountTone");
    expect(source).toContain("getActivityGlyph");
    expect(source).toContain("getActivityGlyphColor");
    expect(source).toContain("item.displayStatus ?? item.status");
  });
});
