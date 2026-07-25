import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { createWalletModel } from "../wallet.model";

const source = readFileSync(resolve(process.cwd(), "src/screens/wallet/wallet.model.ts"), "utf8");

describe("Wallet model Figma 127:252 source contract", () => {
  it("anchors to the Wallet editable light-mode Figma screen set", () => {
    expect(source).toContain('figmaSsotNode: "127:252"');
    expect(source).toContain('figmaSsotName: "Wallet — Editable Light Mode Screen Set"');
  });

  it("keeps the Wallet action model", () => {
    expect(source).toContain('label: "Withdraw"');
    expect(source).toContain('label: "Link Account"');
    expect(source).not.toContain('label: "Deposit"');
    expect(source).not.toContain('label: "Send"');
    expect(source).toContain("hasLinkedAccounts");
  });

  it("gates withdraw behind a linked bank account", () => {
    expect(source).toContain("withdrawDisabled = !hasLinkedAccounts");
    expect(source).toContain("accountRequiredAlert");
  });

  it("keeps the unmocked empty states explicit", () => {
    expect(source).toContain('title: "Wallet ready"');
    expect(source).toContain('title: "No linked accounts"');
    expect(source).toContain('title: "No conversions yet"');
    expect(source).toContain('title: "Low balance"');
  });

  it("does not keep the removed eye visibility label", () => {
    expect(source).not.toContain("visibilityLabel");
    expect(source).not.toContain("Toggle balance visibility");
  });

  it("disables Withdraw and requires Link Account when no bank account is linked", () => {
    const model = createWalletModel({
      balance: { wallet: { id: "wallet-1", xrp: "50" } },
      bankAccounts: [],
      loading: false,
      refreshing: false,
      error: null,
    });

    expect(model.state.hasLinkedAccounts).toBe(false);
    expect(model.actions.find((a) => a.key === "withdraw")?.disabled).toBe(true);
    expect(model.actions.find((a) => a.key === "linkAccount")?.emphasized).toBe(true);
  });

  it("enables Withdraw once a bank account is linked and balance is funded", () => {
    const model = createWalletModel({
      balance: { wallet: { id: "wallet-1", xrp: "50" } },
      bankAccounts: [{ id: "acct-1", displayLabel: "Chase Checking", masked: "•••• 4321" }],
      loading: false,
      refreshing: false,
      error: null,
    });

    expect(model.state.hasLinkedAccounts).toBe(true);
    expect(model.actions.find((a) => a.key === "withdraw")?.disabled).toBe(false);
  });
});
