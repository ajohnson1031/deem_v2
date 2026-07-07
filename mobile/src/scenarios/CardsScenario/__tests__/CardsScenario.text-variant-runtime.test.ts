import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.6.2 runtime text variant fix", () => {
  it("does not use unsupported Text display variant in card-face art", () => {
    expect(source).not.toContain('variant="display"');
  });

  it("uses supported Text variants with explicit visual styles for card-face art", () => {
    expect(source).toContain('variant="headingMedium"');
    expect(source).toContain("cardsType.cardLogo");
    expect(source).toContain("cardsType.cardProcessor");
    expect(source).toContain("cardsType.stackBrand");
  });
});
