import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6 pixel match", () => {
  it("uses 9B6 visual tokens for Cards shell and surfaces", () => {
    expect(source).toContain("@/src/design/tokens/visual");
    expect(source).toContain("visualTokens.screen.background");
    expect(source).toContain("visualTokens.screen.paddingTop");
    expect(source).toContain("visualTokens.cards.heroRadius");
    expect(source).toContain("visualTokens.cards.surfaceRadius");
    expect(source).toContain("visualTokens.cards.subtleShadow");
  });

  it("preserves Cards SSOT labels and states", () => {
    expect(source).toContain("Unable to load cards");
    expect(source).toContain("Loading cards…");
    expect(source).toContain("model.title");
    expect(source).toContain("model.headerActionLabel");
    expect(source).toContain("model.empty.actionLabel");
  });

  it("keeps landing cards model-driven and accessible", () => {
    expect(source).toContain("SavedCardFace");
    expect(source).toContain("CardsLandingStack");
    expect(source).toContain("SelectedCardSummary");
    expect(source).toContain("accessibilityLabel={`${card.networkLabel} ending in ${card.last4}`}");
    expect(source).toContain('onAction("addCard")');
  });
});
