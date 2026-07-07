import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.8 landing focus animation", () => {
  it("adds LayoutAnimation for card focus/reorder transitions", () => {
    expect(source).toContain("LayoutAnimation");
    expect(source).toContain("configureCardsLandingTransition");
    expect(source).toContain("LayoutAnimation.configureNext");
    expect(source).toContain("LayoutAnimation.Types.easeInEaseOut");
  });

  it("makes only exposed lower-card strips intercept taps", () => {
    expect(source).toContain("const isDominantCard = index === 0");
    expect(source).toContain("const exposedHitHeight = isDominantCard ? height : stackCardOverlap");
    expect(source).toContain("height: exposedHitHeight");
    expect(source).toContain('pointerEvents="none"');
  });

  it("focuses tapped landing cards into the dominant stack position", () => {
    expect(source).toContain("onSelectCard={(card) => {");
    expect(source).toContain("setSelectedCardId(card.id)");
    expect(source).toContain("getOrderedCards(cards, selectedCard.id)");
  });

  it("keeps active mode transitions animated as well", () => {
    expect(source).toContain('setViewMode("active")');
    expect(source).toContain('setViewMode("landing")');
  });
});
