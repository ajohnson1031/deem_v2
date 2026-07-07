import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10 visual diff pass 2", () => {
  it("uses mock-faithful card metadata and face rendering", () => {
    expect(source).toContain("getMetadataProcessorLabel");
    expect(source).toContain("getCardArtKind");
    expect(source).toContain("VisaCardFace");
    expect(source).toContain("AmazonCardFace");
    expect(source).toContain("TargetCardFace");
    expect(source).toContain("BestBuyCardFace");
    expect(source).not.toContain("<Badge");
  });

  it("uses lucide icons for the add action and helper", () => {
    expect(source).toContain("lucide-react-native");
    expect(source).toContain("Plus");
    expect(source).toContain("Info");
    expect(source).toContain("<Plus size={22}");
  });

  it("keeps Cards visual contracts and Add Card action", () => {
    expect(source).toContain("visualTokens.screen.background");
    expect(source).toContain("visualTokens.screen.paddingTop");
    expect(source).toContain("visualTokens.cards.heroRadius");
    expect(source).toContain("visualTokens.cards.surfaceRadius");
    expect(source).toContain("visualTokens.cards.subtleShadow");
    expect(source).toContain('onAction("addCard")');
  });
});
