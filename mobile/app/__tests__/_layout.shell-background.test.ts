import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../_layout.tsx"), "utf8");

describe("RootLayout shell background contract", () => {
  it("forces native system background to the neutral app background", () => {
    expect(source).toContain('import * as SystemUI from "expo-system-ui"');
    expect(source).toContain("SystemUI.setBackgroundColorAsync(visualTokens.screen.background)");
  });

  it("keeps boot and stack content backgrounds aligned", () => {
    expect(source).toContain("backgroundColor: visualTokens.screen.background");
    expect(source).toContain("contentStyle");
  });
});
