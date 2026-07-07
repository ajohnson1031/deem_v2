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
  it("creates the SSOT wallet contract with a funded balance", () => {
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
    expect(model.hero.trendLabel).toBe("Live XRP balance");
    expect(model.actions.map((action) => action.label)).toEqual(["Deposit", "Withdraw", "Send"]);
    expect(model.linkedAccountsTitle).toBe("Linked Accounts");
    expect(model.linkedAccountsDescription).toBe(
      "Bank accounts used for withdrawals and payout routing.",
    );
    expect(model.linkedAccounts.map((account) => account.masked)).toEqual([
      "Primary payout •••• 4321",
      "Backup payout •••• 9876",
    ]);
    expect(model.linkedAccounts.map((account) => account.statusLabel)).toEqual([
      "Primary",
      "Backup",
    ]);
    expect(model.linkedAccounts.map((account) => account.actionLabel)).toEqual([
      "Default payout account",
      "Backup payout account",
    ]);
    expect(model.xrpTitle).toBe("XRP");
    expect(model.xrpDescription).toBe(
      "Your live XRP balance and funds currently moving through conversions.",
    );
    expect(model.xrpRows.map((row) => row.label)).toEqual(["Available", "In Conversions"]);
    expect(model.xrpRows.map((row) => row.value)).toEqual(["145.28 XRP", "0.00 XRP"]);
    expect(model.xrpRows.map((row) => row.helper)).toEqual([
      "Ready to withdraw, send, or keep in your Deem wallet.",
      "XRP value still moving through active conversions.",
    ]);
    expect(model.recovery.loadingTitle).toBe("Loading wallet…");
    expect(model.recovery.retryLabel).toBe("Retry");
    expect(model.state.hasFundedBalance).toBe(true);
    expect(model.state.showWallet).toBe(true);
  });

  it("uses unfunded action helper copy when wallet is missing", () => {
    const model = createWalletModel({
      balance: null,
      loading: false,
      refreshing: false,
      error: null,
    });

    expect(model.hero.cryptoValue).toBe("145.28 XRP");
    expect(model.hero.fiatValue).toBe("$382.44 USD");
    expect(model.hero.trendLabel).toBe("Estimated balance until your first conversion");
    expect(model.actions.find((action) => action.key === "deposit")?.emphasized).toBe(true);
    expect(model.actions.find((action) => action.key === "deposit")?.description).toBe(
      "Start by adding value through a card conversion.",
    );
    expect(model.actions.find((action) => action.key === "withdraw")?.disabled).toBe(true);
    expect(model.actions.find((action) => action.key === "withdraw")?.description).toBe(
      "Available after your first completed conversion.",
    );
    expect(model.actions.find((action) => action.key === "send")?.disabled).toBe(true);
    expect(model.actions.find((action) => action.key === "send")?.description).toBe(
      "Available after your wallet has live XRP.",
    );
    expect(model.xrpDescription).toBe(
      "Estimated XRP display until your first completed conversion posts.",
    );
    expect(model.xrpRows.map((row) => row.value)).toEqual(["145.28 XRP", "0.00 XRP pending"]);
    expect(model.xrpRows.map((row) => row.helper)).toEqual([
      "Estimated display balance until live XRP is posted.",
      "Pending conversions will appear here once started.",
    ]);
    expect(model.empty.title).toBe("Wallet ready");
    expect(model.empty.description).toBe(
      "Complete your first conversion to replace the estimated balance with live XRP.",
    );
    expect(model.state.hasWallet).toBe(false);
    expect(model.state.hasFundedBalance).toBe(false);
    expect(model.state.showWallet).toBe(true);
  });

  it("uses unfunded action helper copy when wallet exists but is unfunded", () => {
    const model = createWalletModel({
      balance: {
        wallet: {
          id: "wallet-empty",
          xrp: 0,
          xrpDrops: "0",
        },
      },
      loading: false,
      refreshing: false,
      error: null,
    });

    expect(model.hero.cryptoValue).toBe("145.28 XRP");
    expect(model.hero.fiatValue).toBe("$382.44 USD");
    expect(model.hero.trendLabel).toBe("Estimated balance until your first conversion");
    expect(model.actions.find((action) => action.key === "deposit")?.emphasized).toBe(true);
    expect(model.actions.find((action) => action.key === "withdraw")?.disabled).toBe(true);
    expect(model.actions.find((action) => action.key === "send")?.disabled).toBe(true);
    expect(model.xrpDescription).toBe(
      "Estimated XRP display until your first completed conversion posts.",
    );
    expect(model.state.hasWallet).toBe(true);
    expect(model.state.hasFundedBalance).toBe(false);
    expect(model.state.showWallet).toBe(true);
  });

  it("preserves loading, refreshing, and error state with action copy", () => {
    const model = createWalletModel({
      balance: null,
      loading: true,
      refreshing: true,
      error: "Unable to load wallet.",
    });

    expect(model.hero.cryptoValue).toBe("145.28 XRP");
    expect(model.hero.trendLabel).toBe("Refreshing…");
    expect(model.actions.find((action) => action.key === "deposit")?.emphasized).toBe(true);
    expect(model.actions.find((action) => action.key === "deposit")?.description).toBe(
      "Balance is updating. Deposits remain available.",
    );
    expect(model.actions.find((action) => action.key === "withdraw")?.disabled).toBe(true);
    expect(model.actions.find((action) => action.key === "withdraw")?.description).toBe(
      "Available after balance refresh completes.",
    );
    expect(model.actions.find((action) => action.key === "send")?.disabled).toBe(true);
    expect(model.recovery.loadingTitle).toBe("Loading wallet…");
    expect(model.recovery.loadingDescription).toBe(
      "Fetching your latest balance, linked accounts, and XRP activity.",
    );
    expect(model.recovery.errorTitle).toBe("Unable to load wallet");
    expect(model.recovery.errorDescription).toBe(
      "We couldn’t refresh your wallet. Check your connection and try again.",
    );
    expect(model.recovery.retryLabel).toBe("Retry");
    expect(model.state.loading).toBe(true);
    expect(model.state.refreshing).toBe(true);
    expect(model.state.error).toBe("Unable to load wallet.");
    expect(model.state.hasWallet).toBe(false);
    expect(model.state.hasFundedBalance).toBe(false);
    expect(model.state.showWallet).toBe(true);
  });
});
