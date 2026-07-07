import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.9 screenshot scale correction", () => {
  it("fixes the Withdraw wrap risk by constraining quick action labels to one line", () => {
    expect(source).toContain("numberOfLines={1}");
    expect(source).toContain("adjustsFontSizeToFit");
    expect(source).toContain("minimumFontScale={0.82}");
  });

  it("pulls back the oversized Home typography from the prior pass", () => {
    expect(source).toContain("const quickActionMinHeight = 74");
    expect(source).toContain("const quickActionIconSize = 25");
    expect(source).toContain("fontSize: 12");
    expect(source).toContain("fontSize: 24");
    expect(source).toContain("fontSize: 39");
  });

  it("reduces recent conversion card visual weight", () => {
    expect(source).toContain('padding="md"');
    expect(source).toContain("width: 42");
    expect(source).toContain("<CreditCard size={22}");
    expect(source).toContain("<CheckCircle2 size={13}");
  });
});
