import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.9.1 one-tap active view", () => {
  it("opens active card view from any landing card tap", () => {
    expect(source).toContain("onSelectCard={(card) => {");
    expect(source).toContain("openActiveView(card);");
    expect(source).not.toContain("if (card.id === selectedCard.id)");
  });

  it("keeps openActiveView selecting the tapped card before entering active mode", () => {
    expect(source).toContain("function openActiveView(card: CardInventoryItem)");
    expect(source).toContain("setSelectedCardId(card.id)");
    expect(source).toContain('setViewMode("active")');
  });

  it("keeps View Activity as a second explicit entry point to active view", () => {
    expect(source).toContain("onViewActivity={() => openActiveView(selectedCard)}");
  });

  it("keeps the close affordance returning to landing mode", () => {
    expect(source).toContain("function closeActiveView()");
    expect(source).toContain('setViewMode("landing")');
    expect(source).toContain("Close card details");
  });
});
