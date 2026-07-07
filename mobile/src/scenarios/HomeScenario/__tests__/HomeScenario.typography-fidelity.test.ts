import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.7 typography fidelity pass", () => {
  it("centralizes Home-local typography values for mock fidelity", () => {
    expect(source).toContain("const homeType =");
    expect(source).toContain("greetingEyebrow");
    expect(source).toContain("greetingTitle");
    expect(source).toContain("sectionLabel");
    expect(source).toContain("heroAmount");
    expect(source).toContain("conversionAmount");
  });

  it("applies stronger typography to Home hero and recent conversion", () => {
    expect(source).toContain("...homeType.heroAmount");
    expect(source).toContain("...homeType.heroCrypto");
    expect(source).toContain("...homeType.conversionTitle");
    expect(source).toContain("...homeType.conversionAmount");
    expect(source).toContain("...homeType.statusLabel");
  });

  it("does not keep non-mock hero subtitle or footnote typography slots", () => {
    expect(source).not.toContain("heroSubtitle");
    expect(source).not.toContain("heroFootnote");
  });

  it("keeps the pass scoped to HomeScenario without changing shared Text primitives", () => {
    expect(source).toContain("export function HomeScenario");
    expect(source).not.toContain("createTextVariant");
    expect(source).not.toContain("textVariants");
  });
});
