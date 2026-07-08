import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.11 per-card active activity", () => {
  it("derives Card Activity rows from the selected card context", () => {
    expect(source).toContain("function getSelectedCardActivityGroups(card: CardInventoryItem)");
    expect(source).toContain("getCardArtKind(card)");
    expect(source).toContain("getMetadataProcessorLabel(card)");
    expect(source).toContain("card.networkLabel");
  });

  it("uses brand-specific XRP amounts for selected-card conversions", () => {
    expect(source).toContain("const cardActivityAmountByBrand");
    expect(source).toContain('visa: "+102.4 XRP"');
    expect(source).toContain('amazon: "+41.2 XRP"');
    expect(source).toContain('target: "+31.6 XRP"');
    expect(source).toContain('"best-buy": "+27.8 XRP"');
  });

  it("passes the active card into the Card Activity panel", () => {
    expect(source).toContain("function CardActivityPanel({ card }: { card: CardInventoryItem })");
    expect(source).toContain("const groups = getSelectedCardActivityGroups(card);");
    expect(source).toContain("<CardActivityPanel card={card} />");
  });

  it("keeps the active card one-tap path intact", () => {
    expect(source).toContain("openActiveView(card);");
    expect(source).toContain('setViewMode("active")');
  });
});
