import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.15 active conversion CTA state", () => {
  it("adds selected-card aware convert CTA helpers", () => {
    expect(source).toContain("function getActiveConvertButtonLabel(card: CardInventoryItem)");
    expect(source).toContain(
      'return card.canConvert ? "Convert Balance" : "No Balance to Convert";',
    );
    expect(source).toContain("function getActiveConvertButtonBackground(card: CardInventoryItem)");
    expect(source).toContain("function getActiveConvertButtonTextColor(card: CardInventoryItem)");
  });

  it("renders a visually neutral disabled CTA for non-convertible cards", () => {
    expect(source).toContain('card.canConvert ? cardsTeal : "rgba(148,163,184,0.22)"');
    expect(source).toContain('card.canConvert ? "#FFFFFF" : cardsMuted');
    expect(source).toContain("{getActiveConvertButtonLabel(card)}");
    expect(source).not.toContain("opacity: !card.canConvert ? 0.54 : pressed ? 0.78 : 1");
  });

  it("keeps conversion routing disabled unless the selected card can convert", () => {
    expect(source).toContain("disabled={!card.canConvert}");
    expect(source).toContain("onPress={card.canConvert ? onConvert : undefined}");
    expect(source).toContain('onConvert={() => onAction("convertCard", selectedCard)}');
  });

  it("keeps active-card sticky header actions untouched", () => {
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain("Close card details");
    expect(source).toContain("More card actions");
    expect(source).toContain('onAction("cardActions", selectedCard)');
  });
});
