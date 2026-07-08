import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario active view foundation", () => {
  it("keeps local Cards view mode for landing and active states", () => {
    expect(source).toContain('type CardsViewMode = "landing" | "active"');
    expect(source).toContain("const [viewMode, setViewMode]");
    expect(source).toContain('setViewMode("active")');
    expect(source).toContain('setViewMode("landing")');
  });

  it("keeps active actions in the sticky header layer", () => {
    expect(source).toContain('import { useScreenStickyHeader } from "@/src/layout";');
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain('viewMode === "active" && selectedCard');
    expect(source).toContain("Close card details");
    expect(source).toContain("More card actions");
    expect(source).toContain('onAction("cardActions", selectedCard)');
  });

  it("keeps ActiveCardView focused on selected-card content, not screen chrome", () => {
    expect(source).toContain("function ActiveCardView");
    expect(source).toContain("Convert Balance");
    expect(source).toContain("Card Activity");
    expect(source).toContain("<CardActivityPanel card={card} />");
  });

  it("preserves active close and convert contracts", () => {
    expect(source).toContain("function closeActiveView()");
    expect(source).toContain('setViewMode("landing")');
    expect(source).toContain('onConvert={() => onAction("convertCard", selectedCard)}');
  });
});
