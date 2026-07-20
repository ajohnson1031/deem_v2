import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/HomeScenario/HomeScenario.tsx"),
  "utf8",
);

describe("Home label weight polish source contract", () => {
  it("keeps Home anchored to the current Figma source of truth", () => {
    expect(source).toContain("53:2");
    expect(source).toContain("HOME - Light Mode Intermediate States");
  });

  it("keeps strong label hierarchy without depending on exact formatting", () => {
    expect(source).toContain("fontWeight");
    expect(source).toMatch(/fontWeight:\s*["']?(?:700|800|900)["']?/);
    expect(source).toContain("letterSpacing");
  });
});
