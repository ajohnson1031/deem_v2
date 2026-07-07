import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../ProcessorLogo.tsx"), "utf8");

describe("ProcessorLogo asset system", () => {
  it("maps supported brands to local image assets", () => {
    expect(source).toContain("processorLogoSources");
    expect(source).toContain("visa.png");
    expect(source).toContain("amazon.png");
    expect(source).toContain("target.png");
    expect(source).toContain("best-buy.png");
    expect(source).toContain("generic-card.png");
  });

  it("exposes brand matching and fallback support", () => {
    expect(source).toContain("getProcessorLogoKind");
    expect(source).toContain('return "visa"');
    expect(source).toContain('return "amazon"');
    expect(source).toContain('return "target"');
    expect(source).toContain('return "best-buy"');
    expect(source).toContain('return "generic"');
    expect(source).toContain("ProcessorLogoFallback");
  });
});
