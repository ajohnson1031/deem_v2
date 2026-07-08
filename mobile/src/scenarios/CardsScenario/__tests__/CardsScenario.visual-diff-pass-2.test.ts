import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario visual diff pass 2", () => {
  it("uses sticky screen header instead of inline scroll-away screen chrome", () => {
    expect(source).toContain('import { useScreenStickyHeader } from "@/src/layout";');
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain("paddingTop: 0");
    expect(source).toContain("backgroundColor: visualTokens.screen.background");
  });

  it("keeps landing header actions sticky and SSOT-aligned", () => {
    expect(source).toContain("model.title");
    expect(source).toContain("model.headerActionLabel");
    expect(source).toContain("AddIconButton");
    expect(source).toContain('onAction("addCard")');
  });

  it("keeps active header actions sticky and selected-card aware", () => {
    expect(source).toContain('viewMode === "active" && selectedCard');
    expect(source).toContain("Close card details");
    expect(source).toContain("More card actions");
    expect(source).toContain('onAction("cardActions", selectedCard)');
  });

  it("preserves Cards landing and active visual primitives", () => {
    expect(source).toContain("CardsLandingStack");
    expect(source).toContain("SelectedCardSummary");
    expect(source).toContain("ActiveCardView");
    expect(source).toContain("CardActivityPanel");
  });
});
