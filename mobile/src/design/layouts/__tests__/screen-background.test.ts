import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const scrollPageSource = readFileSync(resolve(currentDir, "../ScrollPage.tsx"), "utf8");
const screenSource = readFileSync(resolve(currentDir, "../Screen.tsx"), "utf8");

describe("shared screen background contract", () => {
  it("keeps ScrollPage background explicit across safe area, scroll view, and content", () => {
    expect(scrollPageSource).toContain('import { visualTokens } from "../tokens/visual"');
    expect(scrollPageSource).toContain("const backgroundColor = visualTokens.screen.background");
    expect(scrollPageSource.match(/backgroundColor/g)?.length).toBeGreaterThanOrEqual(4);
    expect(scrollPageSource).toContain("contentContainerStyle");
    expect(scrollPageSource).toContain("flexGrow: 1");
  });

  it("keeps Screen background explicit across safe area and content view", () => {
    expect(screenSource).toContain('import { visualTokens } from "../tokens/visual"');
    expect(screenSource).toContain("const backgroundColor = visualTokens.screen.background");
    expect(screenSource.match(/backgroundColor/g)?.length).toBeGreaterThanOrEqual(3);
  });
});
