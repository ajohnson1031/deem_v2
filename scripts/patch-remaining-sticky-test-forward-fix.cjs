const fs = require("node:fs");
const path = require("node:path");

const files = new Map([
  [
    "mobile/src/scenarios/CardsScenario/__tests__/CardsScenario.active-view-foundation.test.ts",
    'import { describe, expect, it } from "vitest";\n\nimport { readFileSync } from "node:fs";\nimport { dirname, resolve } from "node:path";\nimport { fileURLToPath } from "node:url";\n\nconst currentDir = dirname(fileURLToPath(import.meta.url));\nconst source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");\n\ndescribe("CardsScenario active view foundation", () => {\n  it("keeps local Cards view mode for landing and active states", () => {\n    expect(source).toContain(\'type CardsViewMode = "landing" | "active"\');\n    expect(source).toContain("const [viewMode, setViewMode]");\n    expect(source).toContain(\'setViewMode("active")\');\n    expect(source).toContain(\'setViewMode("landing")\');\n  });\n\n  it("keeps active actions in the sticky header layer", () => {\n    expect(source).toContain(\'import { useScreenStickyHeader } from "@/src/layout";\');\n    expect(source).toContain("useScreenStickyHeader(");\n    expect(source).toContain(\'viewMode === "active" && selectedCard\');\n    expect(source).toContain("Close card details");\n    expect(source).toContain("More card actions");\n    expect(source).toContain(\'onAction("cardActions", selectedCard)\');\n  });\n\n  it("keeps ActiveCardView focused on selected-card content, not screen chrome", () => {\n    expect(source).toContain("function ActiveCardView");\n    expect(source).toContain("Convert Balance");\n    expect(source).toContain("Card Activity");\n    expect(source).toContain("<CardActivityPanel card={card} />");\n  });\n\n  it("preserves active close and convert contracts", () => {\n    expect(source).toContain("function closeActiveView()");\n    expect(source).toContain(\'setViewMode("landing")\');\n    expect(source).toContain(\'onConvert={() => onAction("convertCard", selectedCard)}\');\n  });\n});\n',
  ],
  [
    "mobile/src/scenarios/CardsScenario/__tests__/CardsScenario.visual-diff-pass-2.test.ts",
    'import { describe, expect, it } from "vitest";\n\nimport { readFileSync } from "node:fs";\nimport { dirname, resolve } from "node:path";\nimport { fileURLToPath } from "node:url";\n\nconst currentDir = dirname(fileURLToPath(import.meta.url));\nconst source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");\n\ndescribe("CardsScenario visual diff pass 2", () => {\n  it("uses sticky screen header instead of inline scroll-away screen chrome", () => {\n    expect(source).toContain(\'import { useScreenStickyHeader } from "@/src/layout";\');\n    expect(source).toContain("useScreenStickyHeader(");\n    expect(source).toContain("paddingTop: 0");\n    expect(source).toContain("backgroundColor: visualTokens.screen.background");\n  });\n\n  it("keeps landing header actions sticky and SSOT-aligned", () => {\n    expect(source).toContain("model.title");\n    expect(source).toContain("model.headerActionLabel");\n    expect(source).toContain("AddIconButton");\n    expect(source).toContain(\'onAction("addCard")\');\n  });\n\n  it("keeps active header actions sticky and selected-card aware", () => {\n    expect(source).toContain(\'viewMode === "active" && selectedCard\');\n    expect(source).toContain("Close card details");\n    expect(source).toContain("More card actions");\n    expect(source).toContain(\'onAction("cardActions", selectedCard)\');\n  });\n\n  it("preserves Cards landing and active visual primitives", () => {\n    expect(source).toContain("CardsLandingStack");\n    expect(source).toContain("SelectedCardSummary");\n    expect(source).toContain("ActiveCardView");\n    expect(source).toContain("CardActivityPanel");\n  });\n});\n',
  ],
  [
    "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.padding-token-restore.test.ts",
    'import { describe, expect, it } from "vitest";\n\nimport { readFileSync } from "node:fs";\nimport { dirname, resolve } from "node:path";\nimport { fileURLToPath } from "node:url";\n\nconst currentDir = dirname(fileURLToPath(import.meta.url));\nconst source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");\n\ndescribe("HomeScenario padding token restore", () => {\n  it("delegates top screen padding to the sticky ScrollableScreen header", () => {\n    expect(source).toContain(\'import { useScreenStickyHeader } from "@/src/layout";\');\n    expect(source).toContain("useScreenStickyHeader(");\n    expect(source).toContain("paddingTop: 0");\n    expect(source).not.toContain("homeTopPadding");\n    expect(source).not.toContain("paddingTop: visualTokens.screen.paddingTop");\n  });\n\n  it("keeps Home root token-driven after header extraction", () => {\n    expect(source).toContain("flex: 1");\n    expect(source).toContain("backgroundColor: visualTokens.screen.background");\n  });\n\n  it("keeps greeting chrome registered as sticky header content", () => {\n    expect(source).toContain("model.greeting.eyebrow");\n    expect(source).toContain("model.greeting.title");\n    expect(source).toContain("model.greeting.avatarLabel");\n    expect(source).toContain("avatarSize");\n  });\n});\n',
  ],
  [
    "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.pixel.test.ts",
    'import { describe, expect, it } from "vitest";\n\nimport { readFileSync } from "node:fs";\nimport { dirname, resolve } from "node:path";\nimport { fileURLToPath } from "node:url";\n\nconst currentDir = dirname(fileURLToPath(import.meta.url));\nconst source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");\n\ndescribe("HomeScenario pixel contract", () => {\n  it("uses 9B6 visual tokens for Home shell and sticky header", () => {\n    expect(source).toContain(\'import { useScreenStickyHeader } from "@/src/layout";\');\n    expect(source).toContain("useScreenStickyHeader(");\n    expect(source).toContain("backgroundColor: visualTokens.screen.background");\n    expect(source).toContain("paddingTop: 0");\n  });\n\n  it("preserves Home greeting and avatar chrome in the sticky layer", () => {\n    expect(source).toContain("model.greeting.eyebrow");\n    expect(source).toContain("model.greeting.title");\n    expect(source).toContain("model.greeting.avatarLabel");\n    expect(source).toContain("avatarSize");\n  });\n\n  it("keeps hero and quick actions model-driven", () => {\n    expect(source).toContain("HomeHeroBalanceCard");\n    expect(source).toContain("HomeQuickActionCard");\n    expect(source).toContain("model.quickActions.map");\n    expect(source).toContain("onQuickAction(action.key)");\n  });\n\n  it("preserves Home activity/conversion sections", () => {\n    expect(source).toContain("Recent Conversion");\n    expect(source).toContain("Conversion in Progress");\n    expect(source).toContain("model.recentConversion");\n    expect(source).toContain("model.inProgressConversion");\n  });\n});\n',
  ],
  [
    "mobile/src/scenarios/WalletScenario/__tests__/WalletScenario.pixel.test.ts",
    'import { describe, expect, it } from "vitest";\n\nimport { readFileSync } from "node:fs";\nimport { dirname, resolve } from "node:path";\nimport { fileURLToPath } from "node:url";\n\nconst currentDir = dirname(fileURLToPath(import.meta.url));\nconst source = readFileSync(resolve(currentDir, "../WalletScenario.tsx"), "utf8");\n\ndescribe("WalletScenario pixel contract", () => {\n  it("uses 9B6 visual tokens for Wallet shell and sticky header", () => {\n    expect(source).toContain(\'import { useScreenStickyHeader } from "@/src/layout";\');\n    expect(source).toContain("useScreenStickyHeader(");\n    expect(source).toContain("backgroundColor: visualTokens.screen.background");\n    expect(source).toContain("paddingTop: 0");\n  });\n\n  it("keeps Wallet title and visibility action in sticky header", () => {\n    expect(source).toContain("model.title");\n    expect(source).toContain("model.visibilityLabel");\n    expect(source).toContain("VisibilityButton");\n    expect(source).toContain(\'onAction("refresh")\');\n  });\n\n  it("preserves Wallet SSOT labels and model-driven sections", () => {\n    expect(source).toContain("model.hero.cryptoValue");\n    expect(source).toContain("model.hero.fiatValue");\n    expect(source).toContain("model.linkedAccountsTitle");\n    expect(source).toContain("model.xrpBalancesTitle");\n  });\n\n  it("keeps wallet action cards accessible and disabled-state aware", () => {\n    expect(source).toContain("WalletActionCard");\n    expect(source).toContain("accessibilityState={{ disabled: Boolean(action.disabled) }}");\n    expect(source).toContain("disabled={action.disabled}");\n  });\n});\n',
  ],
]);

for (const [relativePath, content] of files.entries()) {
  const filePath = path.join(process.cwd(), relativePath);
  fs.writeFileSync(filePath, content);
}

for (const [relativePath] of files.entries()) {
  const content = fs.readFileSync(path.join(process.cwd(), relativePath), "utf8");

  if (content.includes("paddingTop: visualTokens.screen.paddingTop")) {
    throw new Error(`Stale screen padding assertion remains in ${relativePath}`);
  }

  if (content.includes("homeTopPadding")) {
    throw new Error(`Stale Home top-padding assertion remains in ${relativePath}`);
  }

  if (!content.includes("useScreenStickyHeader(")) {
    throw new Error(`Sticky header assertion missing in ${relativePath}`);
  }
}

console.log("Forward-fixed remaining sticky-header source-contract tests.");
