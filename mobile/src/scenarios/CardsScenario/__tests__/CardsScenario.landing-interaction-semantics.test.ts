import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.9 landing interaction semantics", () => {
  it("uses one-tap semantics from landing card to active-card view", () => {
    expect(source).toContain("onSelectCard={(card) => {");
    expect(source).toContain("openActiveView(card);");
    expect(source).not.toContain("if (card.id === selectedCard.id)");
  });

  it("keeps View Activity as an explicit path into active-card mode", () => {
    expect(source).toContain("onViewActivity={() => openActiveView(selectedCard)}");
    expect(source).toContain('setViewMode("active")');
  });

  it("keeps X close returning to the landing stack", () => {
    expect(source).toContain("function closeActiveView()");
    expect(source).toContain('setViewMode("landing")');
    expect(source).toContain("Close card details");
  });

  it("keeps focus transitions animated", () => {
    expect(source).toContain("configureCardsLandingTransition");
    expect(source).toContain("LayoutAnimation.configureNext");
  });
});
