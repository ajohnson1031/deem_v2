import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../WalletScenario.tsx"), "utf8");

describe("WalletScenario pixel contract", () => {
  it("uses 9B6 visual tokens for Wallet shell and sticky header", () => {
    expect(source).toContain('import { useScreenStickyHeader } from "@/src/layout";');
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain("backgroundColor: visualTokens.screen.background");
    expect(source).toContain("paddingTop: 0");
  });

  it("keeps Wallet title and visibility action in sticky header", () => {
    expect(source).toContain("model.title");
    expect(source).toContain("model.visibilityLabel");
    expect(source).toContain("VisibilityButton");
    expect(source).toContain('onAction("refresh")');
  });

  it("preserves Wallet hero and linked-account sections", () => {
    expect(source).toContain("model.hero.label");
    expect(source).toContain("model.hero.cryptoValue");
    expect(source).toContain("model.hero.fiatValue");
    expect(source).toContain("model.hero.trendLabel");
    expect(source).toContain("model.linkedAccountsTitle");
    expect(source).toContain("model.linkedAccountsDescription");
    expect(source).toContain("LinkedAccountRow");
  });

  it("keeps wallet action cards accessible and disabled-state aware", () => {
    expect(source).toContain("WalletActionCard");
    expect(source).toContain("accessibilityRole");
    expect(source).toContain("accessibilityLabel={action.label}");
    expect(source).toContain("accessibilityHint={action.description}");
    expect(source).toContain("accessibilityState");
    expect(source).toContain("disabled: Boolean(action.disabled)");
    expect(source).toContain("disabled={action.disabled}");
  });
});
