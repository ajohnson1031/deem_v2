import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../ActivityScenario.tsx"), "utf8");

describe("ActivityScenario 9B6 pixel contract", () => {
  it("uses 9B6 visual tokens for Activity shell and sticky header", () => {
    expect(source).toContain('import { useScreenStickyHeader } from "@/src/layout";');
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain("backgroundColor: visualTokens.screen.background");
    expect(source).toContain("paddingTop: 0");
  });

  it("preserves Activity SSOT labels and recovery states", () => {
    expect(source).toContain("Unable to load activity");
    expect(source).toContain("Loading activity");
    expect(source).toContain("Add Card");
  });

  it("keeps Activity grouped and model-driven", () => {
    expect(source).toContain("model.activityGroups.map");
    expect(source).toContain("group.items.map");
    expect(source).toContain("ActivityRow");
  });

  it("keeps status and amount hierarchy explicit", () => {
    expect(source).toContain("getActivityAmount");
    expect(source).toContain("getAmountTone");
    expect(source).toContain("getActivityGlyph");
  });
});
