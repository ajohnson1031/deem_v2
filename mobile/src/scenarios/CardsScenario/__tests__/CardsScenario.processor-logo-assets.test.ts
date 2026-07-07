import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.2 processor logo assets", () => {
  it("uses the shared ProcessorLogo component instead of local logo text marks", () => {
    expect(source).toContain("@/src/design/brand");
    expect(source).toContain("ProcessorLogo");
    expect(source).toContain("getProcessorLogoKind");
    expect(source).not.toContain("function BrandLogo");
    expect(source).not.toContain("getCardLogoStyle");
  });

  it("keeps card metadata and mock strictness intact", () => {
    expect(source).toContain("getMetadataProcessorLabel");
    expect(source).toContain("•••• {card.last4}");
    expect(source).toContain("CardConvertButton");
    expect(source).not.toContain("Ready to convert");
    expect(source).not.toContain("card.statusHelper");
  });
});
