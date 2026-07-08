const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(
  process.cwd(),
  "mobile/src/scenarios/WalletScenario/__tests__/WalletScenario.pixel.test.ts"
);

const content = 'import { describe, expect, it } from "vitest";\n\nimport { readFileSync } from "node:fs";\nimport { dirname, resolve } from "node:path";\nimport { fileURLToPath } from "node:url";\n\nconst currentDir = dirname(fileURLToPath(import.meta.url));\nconst source = readFileSync(resolve(currentDir, "../WalletScenario.tsx"), "utf8");\n\ndescribe("WalletScenario pixel contract", () => {\n  it("uses 9B6 visual tokens for Wallet shell and sticky header", () => {\n    expect(source).toContain(\'import { useScreenStickyHeader } from "@/src/layout";\');\n    expect(source).toContain("useScreenStickyHeader(");\n    expect(source).toContain("backgroundColor: visualTokens.screen.background");\n    expect(source).toContain("paddingTop: 0");\n  });\n\n  it("keeps Wallet title and visibility action in sticky header", () => {\n    expect(source).toContain("model.title");\n    expect(source).toContain("model.visibilityLabel");\n    expect(source).toContain("VisibilityButton");\n    expect(source).toContain(\'onAction("refresh")\');\n  });\n\n  it("preserves Wallet hero and linked-account sections", () => {\n    expect(source).toContain("model.hero.label");\n    expect(source).toContain("model.hero.cryptoValue");\n    expect(source).toContain("model.hero.fiatValue");\n    expect(source).toContain("model.hero.trendLabel");\n    expect(source).toContain("model.linkedAccountsTitle");\n    expect(source).toContain("model.linkedAccountsDescription");\n    expect(source).toContain("LinkedAccountRow");\n  });\n\n  it("keeps wallet action cards accessible and disabled-state aware", () => {\n    expect(source).toContain("WalletActionCard");\n    expect(source).toContain("accessibilityRole");\n    expect(source).toContain("accessibilityLabel={action.label}");\n    expect(source).toContain("accessibilityHint={action.description}");\n    expect(source).toContain("accessibilityState");\n    expect(source).toContain("disabled: Boolean(action.disabled)");\n    expect(source).toContain("disabled={action.disabled}");\n  });\n});\n';

fs.writeFileSync(filePath, content);

const source = fs.readFileSync(filePath, "utf8");

for (const stale of [
  "model.xrpBalancesTitle",
  "paddingTop: visualTokens.screen.paddingTop",
]) {
  if (source.includes(stale)) {
    throw new Error(`Stale Wallet pixel assertion remains: ${stale}`);
  }
}

for (const required of [
  "useScreenStickyHeader(",
  "model.hero.cryptoValue",
  "model.linkedAccountsTitle",
  "accessibilityState",
  "disabled: Boolean(action.disabled)",
  "disabled={action.disabled}",
]) {
  if (!source.includes(required)) {
    throw new Error(`Expected Wallet assertion missing: ${required}`);
  }
}

console.log("Forward-fixed Wallet pixel test guard.");
