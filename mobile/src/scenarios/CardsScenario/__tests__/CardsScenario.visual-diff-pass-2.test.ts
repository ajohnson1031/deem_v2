import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10 visual diff pass 2", () => {
  it("uses mock-faithful card metadata instead of badge-heavy status chrome", () => {
    expect(source).toContain("getMetadataProcessorLabel");
    expect(source).toContain("processorLabel");
    expect(source).toContain("•••• {card.last4}");
    expect(source).not.toContain("<Badge");
  });

  it("uses lucide icons for the add action and card metadata", () => {
    expect(source).toContain("lucide-react-native");
    expect(source).toContain("Plus");
    expect(source).toContain("CreditCard");
    expect(source).toContain("<Plus size={22}");
    expect(source).toContain("<CreditCard size={14}");
  });

  it("keeps Cards visual contracts and model-driven conversion actions", () => {
    expect(source).toContain("visualTokens.screen.background");
    expect(source).toContain("visualTokens.screen.paddingTop");
    expect(source).toContain("visualTokens.cards.heroRadius");
    expect(source).toContain("visualTokens.cards.surfaceRadius");
    expect(source).toContain("visualTokens.cards.subtleShadow");
    expect(source).toContain("card.convertActionLabel");
    expect(source).toContain("card.convertActionDisabled");
    expect(source).toContain('onAction("convertCard", card)');
    expect(source).toContain('onAction("addCard")');
  });
});
