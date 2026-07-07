import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.9 typography scale correction", () => {
  it("keeps Home-local typography values but pulls back oversized text", () => {
    expect(source).toContain("const homeType =");
    expect(source).toContain("heroAmount");
    expect(source).toContain("fontSize: 39");
    expect(source).toContain("conversionAmount");
    expect(source).toContain("fontSize: 24");
    expect(source).toContain("actionLabel");
    expect(source).toContain("fontSize: 12");
  });

  it("prevents wrapping in tight Home labels", () => {
    expect(source).toContain("numberOfLines={1}");
    expect(source).toContain("adjustsFontSizeToFit");
    expect(source).toContain("minimumFontScale={0.82}");
  });

  it("keeps the pass scoped to HomeScenario without changing shared Text primitives", () => {
    expect(source).toContain("export function HomeScenario");
    expect(source).not.toContain("createTextVariant");
    expect(source).not.toContain("textVariants");
  });
});
