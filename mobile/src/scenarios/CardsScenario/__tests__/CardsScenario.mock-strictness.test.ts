import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.1 mock strictness", () => {
  it("uses logo-like brand marks instead of placeholder initials", () => {
    expect(source).toContain("function BrandLogo");
    expect(source).toContain("getCardLogoStyle");
    expect(source).toContain('return "amazon"');
    expect(source).toContain('return "target"');
    expect(source).toContain('return "Best Buy"');
  });

  it("shrinks the convert CTA instead of using the generic large Button", () => {
    expect(source).toContain("function CardConvertButton");
    expect(source).toContain("minHeight: 38");
    expect(source).toContain("paddingHorizontal: 18");
    expect(source).toContain("borderRadius: 19");
    expect(source).not.toContain('<Button\n              variant="secondary"');
  });

  it("removes non-mock Ready to convert copy from the rendered card", () => {
    const savedCardStart = source.indexOf("function SavedCard");
    const scenarioStart = source.indexOf("export function CardsScenario");
    const savedCardSource = source.slice(savedCardStart, scenarioStart);

    expect(savedCardSource).not.toContain("card.statusLabel}</Text>\n          </Stack>");
    expect(savedCardSource).not.toContain("Ready to convert");
  });

  it("moves Expired to the right-side state and removes No available balance", () => {
    const savedCardStart = source.indexOf("function SavedCard");
    const scenarioStart = source.indexOf("export function CardsScenario");
    const savedCardSource = source.slice(savedCardStart, scenarioStart);

    expect(savedCardSource).toContain("card.canConvert ? (");
    expect(savedCardSource).toContain("card.balanceCaption");
    expect(savedCardSource).toContain("card.statusLabel");
    expect(savedCardSource).not.toContain("card.statusHelper");
  });
});
