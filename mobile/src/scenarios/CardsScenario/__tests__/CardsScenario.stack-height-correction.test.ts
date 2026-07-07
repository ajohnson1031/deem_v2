import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.6.3 landing stack height correction", () => {
  it("reduces oversized landing card height and overlap", () => {
    expect(source).toContain("const stackCardHeight = 228");
    expect(source).toContain("const stackCardOverlap = 60");
    expect(source).not.toContain("const stackCardHeight = 270");
    expect(source).not.toContain("const stackCardOverlap = 78");
  });

  it("keeps the Apple Wallet-style landing stack structure with corrected hit targets", () => {
    expect(source).toContain("CardsLandingStack");
    expect(source).toContain("SavedCardFace");
    expect(source).toContain("const cardTop = index * stackCardOverlap");
    expect(source).toContain("const hitTop = isDominantCard ? cardTop : exposedStripTop");
    expect(source).toContain("top: hitTop");
    expect(source).toContain("zIndex: 10 - index");
  });

  it("keeps runtime-safe text variants in card face art", () => {
    expect(source).not.toContain('variant="display"');
    expect(source).toContain('variant="headingMedium"');
  });
});
