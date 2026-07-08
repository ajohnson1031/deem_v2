import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

function readSource(path: string) {
  return readFileSync(resolve(root, path), "utf8");
}

describe("9B6.10.13 sticky screen headers foundation", () => {
  it("adds fixed sticky-header infrastructure to ScrollableScreen", () => {
    const source = readSource("src/layout/ScrollableScreen.tsx");

    expect(source).toContain("ScreenStickyHeaderContext");
    expect(source).toContain("useScreenStickyHeader");
    expect(source).toContain('position: "absolute"');
    expect(source).toContain("stickyHeaderHeight + visualTokens.screen.sectionGap");
  });

  it("moves primary screen headers into the sticky header layer", () => {
    for (const file of [
      "src/scenarios/HomeScenario/HomeScenario.tsx",
      "src/scenarios/CardsScenario/CardsScenario.tsx",
      "src/scenarios/WalletScenario/WalletScenario.tsx",
      "src/scenarios/ActivityScenario/ActivityScenario.tsx",
      "src/scenarios/ProfileScenario/ProfileScenario.tsx",
    ]) {
      const source = readSource(file);

      expect(source).toContain('import { useScreenStickyHeader } from "@/src/layout";');
      expect(source).toContain("useScreenStickyHeader(");
      expect(source).toContain("paddingTop: 0");
    }
  });

  it("keeps Cards active actions available in the sticky layer", () => {
    const source = readSource("src/scenarios/CardsScenario/CardsScenario.tsx");

    expect(source).toContain('viewMode === "active" && selectedCard');
    expect(source).toContain("Close card details");
    expect(source).toContain("More card actions");
    expect(source).toContain('onAction("cardActions", selectedCard)');
  });

  it("keeps Activity filters sticky with the Activity title", () => {
    const source = readSource("src/scenarios/ActivityScenario/ActivityScenario.tsx");

    expect(source).toContain("<FilterChip key={filter.key}");
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain("{model.filters.map((filter) => (");
  });
});
