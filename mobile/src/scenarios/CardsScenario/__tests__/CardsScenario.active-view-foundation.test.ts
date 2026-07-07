import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.7 active view foundation", () => {
  it("adds local Cards view mode for landing and active states", () => {
    expect(source).toContain('type CardsViewMode = "landing" | "active"');
    expect(source).toContain("useState<string | null>");
    expect(source).toContain('useState<CardsViewMode>("landing")');
    expect(source).toContain("openActiveView");
    expect(source).toContain("closeActiveView");
  });

  it("renders active card view with close action and no My Cards header in active mode", () => {
    expect(source).toContain("function ActiveCardView");
    expect(source).toContain("Close card details");
    expect(source).toContain("More card actions");
    expect(source).toContain('viewMode === "landing" ? (');
    expect(source).toContain('viewMode === "active"');
  });

  it("renders targeted Card Activity in active-card mode", () => {
    expect(source).toContain("function CardActivityPanel");
    expect(source).toContain("Card Activity");
    expect(source).toContain("Balance checked");
    expect(source).toContain("Quote generated");
    expect(source).toContain("Conversion completed");
    expect(source).toContain("Withdrawal");
    expect(source).toContain("Card added");
  });

  it("keeps active-card actions aligned to SSOT copy", () => {
    expect(source).toContain("Convert Balance");
    expect(source).toContain('onAction("convertCard", selectedCard)');
    expect(source).toContain("onViewActivity={() => openActiveView(selectedCard)}");
  });
});
