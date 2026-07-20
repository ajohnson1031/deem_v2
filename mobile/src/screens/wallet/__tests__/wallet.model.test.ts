import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(resolve(process.cwd(), "src/screens/wallet/wallet.model.ts"), "utf8");

describe("Wallet model Figma 127:252 source contract", () => {
  it("anchors to the Wallet editable light-mode Figma screen set", () => {
    expect(source).toContain('figmaSsotNode: "127:252"');
    expect(source).toContain('figmaSsotName: "Wallet — Editable Light Mode Screen Set"');
  });

  it("keeps the Wallet action model", () => {
    expect(source).toContain('label: "Deposit"');
    expect(source).toContain('label: "Withdraw"');
    expect(source).toContain('label: "Send"');
    expect(source).toContain("description: fundedBalance");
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
});
