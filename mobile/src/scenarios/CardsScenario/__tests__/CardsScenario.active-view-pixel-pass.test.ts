import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.10 active view pixel pass", () => {
  it("tightens active-card height and top action size", () => {
    expect(source).toContain("const activeCardHeight = 224");
    expect(source).toContain("const activeActionSize = 42");
    expect(source).not.toContain("const activeCardHeight = 236");
  });

  it("keeps active view in a focused headerless object state with sticky actions", () => {
    expect(source).toContain("function ActiveCardView");
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain('viewMode === "active" && selectedCard');
    expect(source).toContain("Close card details");
    expect(source).toContain("More card actions");
  });

  it("adds breathing room around the CTA and Card Activity panel", () => {
    expect(source).toContain("paddingBottom: 18");
    expect(source).toContain("paddingBottom: 22");
    expect(source).toContain("<View style={{ height: 4 }} />");
    expect(source).toContain("Card Activity");
  });

  it("keeps Convert Balance softened-square instead of pill-like", () => {
    expect(source).toContain("const summaryButtonRadius = 10");
    expect(source).toContain("Convert Balance");
    expect(source).toContain("minHeight: 48");
  });
});
