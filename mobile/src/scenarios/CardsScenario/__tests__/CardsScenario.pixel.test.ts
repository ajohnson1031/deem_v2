import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6 pixel contract", () => {
  it("uses 9B6 visual tokens for Cards shell and sticky header", () => {
    expect(source).toContain('import { useScreenStickyHeader } from "@/src/layout";');
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain("backgroundColor: visualTokens.screen.background");
    expect(source).toContain("paddingTop: 0");
  });

  it("preserves Cards landing SSOT structure", () => {
    expect(source).toContain("CardsLandingStack");
    expect(source).toContain("SelectedCardSummary");
    expect(source).toContain("Tap a card to view details.");
    expect(source).toContain("View Activity");
  });

  it("preserves populated card face artwork for every supported brand", () => {
    expect(source).toContain("function VisaCardFace");
    expect(source).toContain("function AmazonCardFace");
    expect(source).toContain("function TargetCardFace");
    expect(source).toContain("function BestBuyCardFace");
    expect(source).toContain("card.balanceLabel");
    expect(source).toContain("card.last4");
  });
});
