import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.8.1 landing hit target fix", () => {
  it("positions non-dominant card hit targets over the actual exposed bottom strip", () => {
    expect(source).toContain("const cardTop = index * stackCardOverlap");
    expect(source).toContain("const exposedStripTop = cardTop + height - stackCardOverlap");
    expect(source).toContain("const hitTop = isDominantCard ? cardTop : exposedStripTop");
    expect(source).toContain("top: hitTop");
  });

  it("shifts lower card artwork upward inside the exposed-strip pressable", () => {
    expect(source).toContain(
      "const artworkOffsetTop = isDominantCard ? 0 : -1 * (height - stackCardOverlap)",
    );
    expect(source).toContain("top: artworkOffsetTop");
    expect(source).toContain('pointerEvents="none"');
  });

  it("keeps focus animation and selected-card reordering intact", () => {
    expect(source).toContain("configureCardsLandingTransition");
    expect(source).toContain("setSelectedCardId(card.id)");
    expect(source).toContain("getOrderedCards(cards, selectedCard.id)");
  });
});
