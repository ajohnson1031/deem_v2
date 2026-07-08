import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../WalletScenario.tsx"), "utf8");

describe("WalletScenario 9B6 pixel contract", () => {
  it("uses 9B6 visual tokens for Wallet shell and sticky header", () => {
    expect(source).toContain('import { useScreenStickyHeader } from "@/src/layout";');
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain("backgroundColor: visualTokens.screen.background");
    expect(source).toContain("paddingTop: 0");
  });

  it("preserves Wallet SSOT labels and model-driven sections", () => {
    expect(source).toContain("model.title");
    expect(source).toContain("model.hero.cryptoValue");
    expect(source).toContain("model.linkedAccountsTitle");
    expect(source).toContain("model.xrpBalancesTitle");
  });

  it("keeps wallet action cards accessible and disabled-state aware", () => {
    expect(source).toContain("WalletActionCard");
    expect(source).toContain("accessibilityState={{ disabled: Boolean(action.disabled) }}");
    expect(source).toContain("disabled={action.disabled}");
  });
});
