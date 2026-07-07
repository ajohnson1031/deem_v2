import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.2 processor logo assets", () => {
  it("keeps brand-specific card-face rendering for the landing stack", () => {
    expect(source).toContain("getCardArtKind");
    expect(source).toContain("VisaCardFace");
    expect(source).toContain("AmazonCardFace");
    expect(source).toContain("TargetCardFace");
    expect(source).toContain("BestBuyCardFace");
  });

  it("keeps card metadata and landing mock strictness intact", () => {
    expect(source).toContain("getMetadataProcessorLabel");
    expect(source).toContain("•••• {card.last4}");
    expect(source).toContain("SelectedCardSummary");
    expect(source).toContain("View Activity");
    expect(source).not.toContain("Ready to convert");
    expect(source).not.toContain("card.statusHelper");
  });
});
