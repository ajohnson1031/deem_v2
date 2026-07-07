import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.1 mock strictness", () => {
  it("uses card-face art instead of placeholder initials or rows", () => {
    expect(source).toContain("SavedCardFace");
    expect(source).toContain("VisaCardFace");
    expect(source).toContain("AmazonCardFace");
    expect(source).toContain("TargetCardFace");
    expect(source).toContain("BestBuyCardFace");
    expect(source).not.toContain("function BrandLogo");
    expect(source).not.toContain("getCardLogoStyle");
  });

  it("uses a View Activity CTA in the landing summary instead of per-card Convert CTAs", () => {
    expect(source).toContain("View Activity");
    expect(source).toContain("SelectedCardSummary");
    expect(source).toContain("summaryButtonRadius");
    expect(source).not.toContain("function CardConvertButton");
  });

  it("removes non-mock Ready to convert copy from the rendered landing view", () => {
    expect(source).not.toContain("Ready to convert");
    expect(source).not.toContain("card.statusHelper");
  });

  it("does not render expired copy or no-balance copy on the landing stack", () => {
    expect(source).not.toContain("No available balance");
    expect(source).not.toContain("card.statusLabel");
  });
});
