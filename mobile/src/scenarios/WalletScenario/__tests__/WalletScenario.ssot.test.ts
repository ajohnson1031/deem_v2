import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/WalletScenario/WalletScenario.tsx"),
  "utf8",
);

describe("WalletScenario SSOT source contract", () => {
  it("keeps the Wallet source of truth node", () => {
    expect(source).toContain("127:252");
    expect(source).toContain("Wallet — Editable Light Mode Screen Set");
  });

  it("keeps Wallet error rendering exclusive", () => {
    expect(source).toContain("WalletErrorState");
    expect(source).toMatch(/model\.state\.error\s*\?/);
    expect(source).toMatch(/:\s*model\.state\.loading\s*\?/);
  });

  it("keeps action-focused Wallet sections", () => {
    expect(source).toContain("WalletHero");
    expect(source).toContain("LinkedAccountsSection");
    expect(source).toContain("XrpSection");
    expect(source).toContain("AccountRequiredAlert");
    expect(source).not.toContain("SendPanel");
  });

  it("does not render the removed balance eye affordance", () => {
    expect(source).not.toContain("Eye");
    expect(source).not.toContain("Toggle balance visibility");
  });
});
