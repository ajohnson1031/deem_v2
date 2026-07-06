import { describe, expect, it } from "vitest";

import { createWalletModel } from "../wallet.model";

const balance = {
  wallet: {
    id: "wallet-1",
    xrp: 145.28,
    xrpDrops: "145280000",
  },
};

describe("createWalletModel", () => {
  it("creates the SSOT wallet contract", () => {
    const model = createWalletModel({
      balance,
      loading: false,
      refreshing: false,
      error: null,
    });

    expect(model.title).toBe("Wallet");
    expect(model.hero.label).toBe("Total Balance");
    expect(model.hero.cryptoValue).toBe("145.28 XRP");
    expect(model.hero.fiatValue).toBe("$382.09 USD");
    expect(model.actions.map((action) => action.label)).toEqual(["Deposit", "Withdraw", "Send"]);
    expect(model.linkedAccountsTitle).toBe("Linked Accounts");
    expect(model.linkedAccounts.map((account) => account.masked)).toEqual([
      "Chase •••• 4321",
      "•••• 9876",
    ]);
    expect(model.xrpRows.map((row) => row.label)).toEqual(["Available", "In Conversions"]);
  });

  it("preserves loading, refreshing, and error state", () => {
    const model = createWalletModel({
      balance: null,
      loading: true,
      refreshing: true,
      error: "Unable to load wallet.",
    });

    expect(model.hero.cryptoValue).toBe("0.00 XRP");
    expect(model.hero.trendLabel).toBe("Refreshing…");
    expect(model.state.loading).toBe(true);
    expect(model.state.refreshing).toBe(true);
    expect(model.state.error).toBe("Unable to load wallet.");
    expect(model.state.hasWallet).toBe(false);
  });
});
