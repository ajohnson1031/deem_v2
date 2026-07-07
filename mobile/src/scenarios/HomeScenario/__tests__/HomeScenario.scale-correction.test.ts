import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.14 screenshot scale correction", () => {
  it("fixes the Withdraw wrap risk by constraining quick action labels to one line", () => {
    expect(source).toContain("numberOfLines={1}");
    expect(source).toContain("adjustsFontSizeToFit");
    expect(source).toContain("minimumFontScale={0.82}");
  });

  it("keeps the corrected Home typography scale", () => {
    expect(source).toContain("const quickActionMinHeight = 74");
    expect(source).toContain("const quickActionIconSize = 25");
    expect(source).toContain("fontSize: 12");
    expect(source).toContain("fontSize: 23");
    expect(source).toContain("fontSize: 39");
  });

  it("keeps the recent conversion mock metadata instead of stale icon-pill assertions", () => {
    expect(source).toContain('padding="md"');
    expect(source).toContain("width: 42");
    expect(source).toContain("homeRecentProcessorLabel");
    expect(source).toContain("homeRecentMaskedCardLabel");
    expect(source).toContain("<CreditCard size={14}");
    expect(source).not.toContain("<CheckCircle2");
  });
});
