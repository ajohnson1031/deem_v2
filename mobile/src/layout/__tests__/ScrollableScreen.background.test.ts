import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../ScrollableScreen.tsx"), "utf8");

describe("ScrollableScreen background contract", () => {
  it("uses the 9B6 screen background token", () => {
    expect(source).toContain('import { visualTokens } from "@/src/design/tokens/visual"');
    expect(source).toContain("const backgroundColor = visualTokens.screen.background");
  });

  it("sets background on both ScrollView and content container", () => {
    expect(source).toContain("style={{ flex: 1, backgroundColor }}");
    expect(source).toContain("flexGrow: 1");
    expect(source).toContain("backgroundColor,");
  });

  it("preserves scroll behavior", () => {
    expect(source).toContain('keyboardShouldPersistTaps="handled"');
    expect(source).toContain("showsVerticalScrollIndicator={false}");
    expect(source).toContain("paddingBottom: 32");
  });
});
