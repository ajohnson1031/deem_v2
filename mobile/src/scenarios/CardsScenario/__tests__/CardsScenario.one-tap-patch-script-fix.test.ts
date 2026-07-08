import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.9.2 one-tap patch script fix", () => {
  it("opens active card view directly from the landing stack card tap", () => {
    expect(source).toContain("onSelectCard={(card) => {");
    expect(source).toContain("openActiveView(card);");
    expect(source).not.toContain(
      "configureCardsLandingTransition();\n                setSelectedCardId(card.id);\n              }}",
    );
    expect(source).not.toContain("if (card.id === selectedCard.id)");
  });

  it("keeps openActiveView responsible for selection and active mode transition", () => {
    expect(source).toContain("function openActiveView(card: CardInventoryItem)");
    expect(source).toContain("setSelectedCardId(card.id)");
    expect(source).toContain('setViewMode("active")');
  });
});
