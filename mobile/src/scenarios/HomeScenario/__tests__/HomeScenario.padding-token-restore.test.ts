import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.1 padding token restore", () => {
  it("derives the pass-2 compact Home padding from the 9B6 screen token", () => {
    expect(source).toContain("const homeTopPadding = visualTokens.screen.paddingTop - 6");
    expect(source).toContain("paddingTop: homeTopPadding");
  });
});
