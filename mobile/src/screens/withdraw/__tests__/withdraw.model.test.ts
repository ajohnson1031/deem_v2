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
    expect(model.subtitle).toBe("Move available XRP value to your linked bank account.");
    expect(model.available.label).toBe("Available Balance");
    expect(model.available.xrpValue).toBe("145.28 XRP");
    expect(model.available.helper).toBe("This is the amount currently available for withdrawal.");
    expect(model.amount.label).toBe("USD Amount");
    expect(model.amount.helper).toBe("Enter the USD amount you want deposited to your bank.");
    expect(model.amount.validationMessage).toBeNull();
    expect(model.destination.label).toBe("Chase Checking");
    expect(model.destination.helper).toBe("Primary payout •••• 4321");
    expect(model.destination.statusLabel).toBe("Primary");
    expect(model.estimate.title).toBe("Withdrawal Estimate");
    expect(model.estimate.helper).toBe(
      "Review the estimated XRP deduction and bank arrival before continuing.",
    );
    expect(model.actions.reviewLabel).toBe("Review Withdrawal");
    expect(model.actions.disabledReason).toBeNull();
    expect(model.actions.canReview).toBe(true);
    expect(model.shortcuts.map((shortcut) => shortcut.label)).toEqual(["25%", "50%", "75%", "Max"]);
    expect(model.shortcuts.find((shortcut) => shortcut.key === "50")?.selected).toBe(true);
  });

  it("shows amount-required copy when amount is empty", () => {
    const model = createWithdrawModel({
      balance,
      amountUsd: "",
      selectedShortcut: null,
      loading: false,
      error: null,
    });

    expect(model.amount.validationMessage).toBe("Enter an amount to continue.");
    expect(model.actions.disabledReason).toBe("Enter an amount to continue.");
    expect(model.actions.canReview).toBe(false);
  });

  it("shows available-balance copy when amount exceeds balance", () => {
    const model = createWithdrawModel({
      balance,
      amountUsd: "99999.00",
      selectedShortcut: null,
      loading: false,
      error: null,
    });

    expect(model.amount.validationMessage).toBe("Amount exceeds your available XRP balance.");
    expect(model.actions.disabledReason).toBe("Amount exceeds your available XRP balance.");
    expect(model.actions.canReview).toBe(false);
  });

  it("disables review when loading", () => {
    const loadingModel = createWithdrawModel({
      balance,
      amountUsd: "50.00",
      selectedShortcut: "50",
      loading: true,
      error: null,
    });

    expect(loadingModel.actions.reviewLabel).toBe("Preparing Review…");
    expect(loadingModel.actions.disabledReason).toBe("Preparing your withdrawal review.");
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
