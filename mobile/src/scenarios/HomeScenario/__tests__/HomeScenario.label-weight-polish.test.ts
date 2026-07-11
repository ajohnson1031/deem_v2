import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario label weight polish", () => {
  it("makes section labels stronger than body text", () => {
    expect(source).toContain("sectionLabelSize: Math.round(14 * scale)");
    expect(source).toContain('fontWeight: "800"');
    expect(source).toContain("letterSpacing: -0.1");
  });

  it("makes quick action button labels stronger than body text", () => {
    expect(source).toContain("actionLabelSize: Math.round(13 * scale)");
    expect(source).toContain("letterSpacing: -0.15");
    expect(source).toContain("{action.label}");
  });
});
