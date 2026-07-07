import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../_layout.tsx"), "utf8");

describe("RootLayout shell background contract", () => {
  it("forces native system background to the neutral app background", () => {
    expect(source).toContain('import * as SystemUI from "expo-system-ui"');
    expect(source).toContain("SystemUI.setBackgroundColorAsync(shellBackground)");
  });

  it("keeps boot, safe area, and stack content backgrounds aligned", () => {
    expect(source).toContain("const shellBackground = visualTokens.screen.background");
    expect(source).toContain("backgroundColor: shellBackground");
    expect(source).toContain("contentStyle");
    expect(source).toContain("style={{ flex: 1, backgroundColor: shellBackground }}");
  });

  it("locks the app to the light design theme while matching the light mock", () => {
    expect(source).toContain('<DesignThemeProvider preference="light">');
    expect(source).toContain('import { StatusBar } from "expo-status-bar"');
    expect(source).toContain('<StatusBar style="dark" backgroundColor={shellBackground} />');
  });
});
