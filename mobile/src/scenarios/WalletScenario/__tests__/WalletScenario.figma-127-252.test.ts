import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/WalletScenario/WalletScenario.tsx"),
  "utf8",
);

describe("WalletScenario Figma 127:252 source contract", () => {
  it("anchors the Wallet scenario to the editable light-mode screen set", () => {
    expect(source).toContain('const figmaSsotNode = "127:252"');
    expect(source).toContain("Wallet — Editable Light Mode Screen Set");
    expect(source).toContain('testID="wallet-figma-127-252"');
  });

  it("keeps Wallet sections and empty-state support", () => {
    expect(source).toContain("WalletHero");
    expect(source).toContain("LinkedAccountsSection");
    expect(source).toContain("XrpSection");
    expect(source).toContain("EmptyInlineState");
    expect(source).toContain("LowBalanceAlert");
  });

  it("does not render the removed eye icon affordance", () => {
    expect(source).not.toContain("Eye");
    expect(source).not.toContain("visibilityLabel");
    expect(source).not.toContain("Toggle balance visibility");
  });
});
