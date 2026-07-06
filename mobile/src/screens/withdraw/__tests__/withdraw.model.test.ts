import { describe, expect, it } from "vitest";

import { createWithdrawModel } from "../withdraw.model";

const balance = {
  wallet: {
    id: "wallet-1",
    xrp: 145.28,
    xrpDrops: "145280000",
  },
};

describe("createWithdrawModel", () => {
  it("creates the SSOT withdraw screen contract", () => {
    const model = createWithdrawModel({
      balance,
      amountUsd: "50.00",
      selectedShortcut: "50",
      loading: false,
      error: null,
    });

    expect(model.title).toBe("Withdraw");
    expect(model.available.label).toBe("Available Balance");
    expect(model.available.xrpValue).toBe("145.28 XRP");
    expect(model.amount.label).toBe("USD Amount");
    expect(model.destination.label).toBe("Chase Checking");
    expect(model.actions.reviewLabel).toBe("Review Withdrawal");
    expect(model.actions.canReview).toBe(true);
    expect(model.shortcuts.map((shortcut) => shortcut.label)).toEqual(["25%", "50%", "75%", "Max"]);
    expect(model.shortcuts.find((shortcut) => shortcut.key === "50")?.selected).toBe(true);
  });

  it("disables review when amount is empty or loading", () => {
    const emptyModel = createWithdrawModel({
      balance,
      amountUsd: "",
      selectedShortcut: null,
      loading: false,
      error: null,
    });

    expect(emptyModel.actions.canReview).toBe(false);

    const loadingModel = createWithdrawModel({
      balance,
      amountUsd: "50.00",
      selectedShortcut: "50",
      loading: true,
      error: null,
    });

    expect(loadingModel.actions.reviewLabel).toBe("Preparing Review…");
    expect(loadingModel.actions.canReview).toBe(false);
  });

  it("preserves error state for recovery UI", () => {
    const model = createWithdrawModel({
      balance,
      amountUsd: "50.00",
      selectedShortcut: "50",
      loading: false,
      error: "Unable to prepare withdrawal review.",
    });

    expect(model.state.error).toBe("Unable to prepare withdrawal review.");
  });
});
