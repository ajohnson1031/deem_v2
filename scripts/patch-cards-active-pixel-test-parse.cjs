const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(
  process.cwd(),
  "mobile/src/scenarios/CardsScenario/__tests__/CardsScenario.active-view-pixel-pass.test.ts",
);

const fixed =
  'import { describe, expect, it } from "vitest";\n\nimport { readFileSync } from "node:fs";\nimport { dirname, resolve } from "node:path";\nimport { fileURLToPath } from "node:url";\n\nconst currentDir = dirname(fileURLToPath(import.meta.url));\nconst source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");\n\ndescribe("CardsScenario 9B6.10.10 active view pixel pass", () => {\n  it("tightens active-card height and top action size", () => {\n    expect(source).toContain("const activeCardHeight = 224");\n    expect(source).toContain("const activeActionSize = 42");\n    expect(source).not.toContain("const activeCardHeight = 236");\n  });\n\n  it("keeps active view in a focused headerless object state", () => {\n    expect(source).toContain("function ActiveCardView");\n    expect(source).toContain("Close card details");\n    expect(source).toContain("More card actions");\n    expect(source).toContain(\'viewMode === "landing" ? (\');\n    expect(source).toContain(\'viewMode === "active"\');\n  });\n\n  it("adds breathing room around the CTA and Card Activity panel", () => {\n    expect(source).toContain("paddingBottom: 18");\n    expect(source).toContain("paddingBottom: 22");\n    expect(source).toContain(\'<View style={{ height: 4 }} />\');\n    expect(source).toContain("Card Activity");\n  });\n\n  it("keeps Convert Balance softened-square instead of pill-like", () => {\n    expect(source).toContain("const summaryButtonRadius = 10");\n    expect(source).toContain("Convert Balance");\n    expect(source).toContain("minHeight: 48");\n  });\n});\n';

fs.writeFileSync(filePath, fixed);

const source = fs.readFileSync(filePath, "utf8");

if (source.includes('expect(source).toContain("viewMode === "landing" ? (");')) {
  throw new Error("Bad unescaped landing assertion is still present.");
}

if (!source.includes("expect(source).toContain('viewMode === \"landing\" ? (');")) {
  throw new Error("Safe quoted landing assertion was not written.");
}

console.log("Rewrote CardsScenario.active-view-pixel-pass.test.ts with safe quoted assertions.");
