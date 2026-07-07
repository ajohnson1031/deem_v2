import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.8.4 populated card faces", () => {
  it("passes card data into every brand-specific card face", () => {
    expect(source).toContain("function AmazonCardFace({ card }: { card: CardInventoryItem })");
    expect(source).toContain("function TargetCardFace({ card }: { card: CardInventoryItem })");
    expect(source).toContain("function BestBuyCardFace({ card }: { card: CardInventoryItem })");
    expect(source).toContain("<AmazonCardFace card={card} />");
    expect(source).toContain("<TargetCardFace card={card} />");
    expect(source).toContain("<BestBuyCardFace card={card} />");
  });

  it("renders balance and last-four metadata inside non-Visa card faces", () => {
    const amazonStart = source.indexOf("function AmazonCardFace");
    const targetStart = source.indexOf("function TargetCardFace");
    const bestBuyStart = source.indexOf("function BestBuyCardFace");
    const genericStart = source.indexOf("function GenericCardFace");

    const amazonSource = source.slice(amazonStart, targetStart);
    const targetSource = source.slice(targetStart, bestBuyStart);
    const bestBuySource = source.slice(bestBuyStart, genericStart);

    for (const cardSource of [amazonSource, targetSource, bestBuySource]) {
      expect(cardSource).toContain("card.balanceLabel");
      expect(cardSource).toContain("card.last4");
      expect(cardSource).toContain("Balance");
    }
  });

  it("keeps selected-card summary model driven", () => {
    expect(source).toContain("card.networkLabel");
    expect(source).toContain("card.balanceCaption");
    expect(source).toContain("card.balanceLabel");
  });
});
