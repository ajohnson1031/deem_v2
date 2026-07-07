import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.6 landing view foundation", () => {
  it("implements the Cards landing SSOT structure", () => {
    expect(source).toContain("CardsLandingStack");
    expect(source).toContain("SavedCardFace");
    expect(source).toContain("SelectedCardSummary");
    expect(source).toContain("LandingHelper");
    expect(source).toContain("Tap a card to view details.");
  });

  it("uses a layered Apple Wallet-style card stack with corrected exposed-strip hit targets", () => {
    expect(source).toContain("const stackCardHeight");
    expect(source).toContain("const stackCardOverlap");
    expect(source).toContain('position: "absolute"');
    expect(source).toContain("const cardTop = index * stackCardOverlap");
    expect(source).toContain("const hitTop = isDominantCard ? cardTop : exposedStripTop");
    expect(source).toContain("top: hitTop");
    expect(source).toContain("zIndex: 10 - index");
  });

  it("renders the selected card summary panel from model-driven top card fields", () => {
    expect(source).toContain("SelectedCardSummary");
    expect(source).toContain("card.networkLabel");
    expect(source).toContain("card.last4");
    expect(source).toContain("card.balanceCaption");
    expect(source).toContain("card.balanceLabel");
    expect(source).toContain("View Activity");
  });

  it("keeps non-SSOT row copy out of the landing stack", () => {
    expect(source).not.toContain("function CardConvertButton");
    expect(source).not.toContain("Ready to convert");
    expect(source).not.toContain("No available balance");
  });
});
