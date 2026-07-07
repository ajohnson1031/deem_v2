import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../WalletScenario.tsx"), "utf8");

describe("WalletScenario 9B6 pixel match", () => {
  it("uses 9B6 visual tokens for Wallet shell and surfaces", () => {
    expect(source).toContain("@/src/design/tokens/visual");
    expect(source).toContain("visualTokens.screen.background");
    expect(source).toContain("visualTokens.screen.paddingTop");
    expect(source).toContain("visualTokens.cards.heroRadius");
    expect(source).toContain("visualTokens.cards.surfaceRadius");
    expect(source).toContain("visualTokens.cards.actionRadius");
    expect(source).toContain("visualTokens.cards.subtleShadow");
  });

  it("preserves Wallet SSOT labels and model-driven sections", () => {
    expect(source).toContain("model.title");
    expect(source).toContain("model.hero.label");
    expect(source).toContain("model.linkedAccountsTitle");
    expect(source).toContain("model.xrpTitle");
    expect(source).toContain("model.recovery.errorTitle");
    expect(source).toContain("model.recovery.loadingTitle");
    expect(source).toContain("Add Card");
  });

  it("keeps wallet action cards accessible and disabled-state aware", () => {
    expect(source).toContain("WalletActionCard");
    expect(source).toContain("accessibilityHint={action.description}");
    expect(source).toContain("accessibilityState={{ disabled: Boolean(action.disabled) }}");
    expect(source).toContain("disabled={action.disabled}");
  });
});
