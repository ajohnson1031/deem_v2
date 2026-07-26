import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const homeSource = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario navbar/header/error polish", () => {
  it("uses the Figma retry layout under the error copy instead of under the icon", () => {
    expect(homeSource).toContain("function RetryButton");
    expect(homeSource).toContain("<RetryButton onPress={onRetry} />");
    expect(homeSource).toContain('alignItems: "flex-start"');
  });

  it("frames the error icon in a squarish red-tinted tile matching the provider-mark shape", () => {
    expect(homeSource).toContain("<AlertCircle");
    expect(homeSource).toContain('backgroundColor: "#FEF2F2"');
    expect(homeSource).toContain("borderRadius: 11");
  });

  it("keeps the Home content more compact so the error state can fit", () => {
    expect(homeSource).toContain("heroHeight: Math.round(138 * scale)");
    expect(homeSource).toContain("quickActionHeight: Math.round(76 * scale)");
    expect(homeSource).toContain("sectionCardMinHeight: Math.round(112 * scale)");
  });
});
