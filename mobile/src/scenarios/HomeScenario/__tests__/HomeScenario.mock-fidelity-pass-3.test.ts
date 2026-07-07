import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.5 mock fidelity pass 3", () => {
  it("adopts lucide icons for Home actions and cards", () => {
    expect(source).toContain("lucide-react-native");
    expect(source).toContain("Plus");
    expect(source).toContain("RefreshCcw");
    expect(source).toContain("ArrowDown");
    expect(source).toContain("ScanLine");
    expect(source).toContain("CreditCard");
    expect(source).toContain("CheckCircle2");
  });

  it("uses light-mode hero coloring with an edge-to-edge chart region", () => {
    expect(source).toContain('const homeSurface = "#FFFFFF"');
    expect(source).toContain('const homeSoftBlue = "#EEF6FF"');
    expect(source).toContain('width: "48%"');
    expect(source).toContain("top: 0");
    expect(source).toContain("right: 0");
    expect(source).toContain("bottom: 0");
  });

  it("uses a custom mock-faithful recent conversion card instead of the generic card", () => {
    expect(source).toContain("function HomeRecentConversionCard");
    expect(source).toContain("HomeRecentConversionCard model={model.recentConversion}");
    expect(source).toContain("model.amountLabel.includes");
    expect(source).toContain("model.statusLabel");
    expect(source).toContain("model.timestampLabel");
  });
});
