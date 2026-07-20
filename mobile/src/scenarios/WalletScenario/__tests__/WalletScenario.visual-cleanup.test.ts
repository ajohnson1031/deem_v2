import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { createWalletModel } from "@/src/screens/wallet";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/WalletScenario/WalletScenario.tsx"),
  "utf8",
);

describe("Wallet visual cleanup contract", () => {
  it("keeps Wallet errors exclusive instead of rendering normal content below them", () => {
    expect(source).toContain("WalletErrorState");
    expect(source).toContain("model.state.error ? (");
    expect(source).toContain(") : model.state.loading ? (");
    expect(source).not.toContain("model.state.error ? (\n        <Surface");
  });

  it("does not duplicate the Wallet title inside the scenario", () => {
    expect(source).not.toContain("{model.title}");
    expect(source).not.toContain("fontSize: 28,\n              lineHeight: 34");
  });

  it("does not render the removed eye or balance visibility affordance", () => {
    expect(source).not.toContain("Eye");
    expect(source).not.toContain("visibilityLabel");
    expect(source).not.toContain("Toggle balance visibility");
    expect(source).not.toContain("◎");
  });

  it("preserves the Wallet Figma and empty state contracts", () => {
    const model = createWalletModel({ balance: null, loading: false, refreshing: false });

    expect(model.figmaSsotNode).toBe("127:252");
    expect(model.emptyStates.wallet.title).toBe("Wallet ready");
    expect(model.emptyStates.linkedAccounts.title).toBe("No linked accounts");
    expect(model.emptyStates.conversions.title).toBe("No conversions yet");
  });
});
