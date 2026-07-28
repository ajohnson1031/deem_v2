import { describe, expect, it } from "vitest";

import type { BankAccountDto } from "@/src/lib/contracts";

import { createConfirmWithdrawalModel } from "../confirmWithdrawal.model";

// displayLabel mirrors the real backend's bankDisplay() shape: "<provider> <masked>".
const bankAccount: BankAccountDto = {
  id: "bank-1",
  provider: "Chase",
  displayLabel: "Chase •••• 4321",
  masked: "•••• 4321",
  isPrimary: true,
};

describe("createConfirmWithdrawalModel", () => {
  it("computes USD equivalent, fee, and net amount rows", () => {
    const model = createConfirmWithdrawalModel({
      xrpAmount: 145.28,
      rate: 1.5,
      bankAccount,
      loading: false,
      error: null,
    });

    expect(model.title).toBe("Confirm Withdrawal");
    expect(model.rows.map((row) => row.label)).toEqual([
      "Amount",
      "USD equivalent",
      "Fee",
      "Destination",
      "You'll Receive",
      "Estimated Arrival",
    ]);
    expect(model.rows.find((row) => row.label === "Amount")?.value).toBe("145.28 XRP");
    expect(model.rows.find((row) => row.label === "USD equivalent")?.value).toBe("$96.85");
    expect(model.rows.find((row) => row.label === "Fee")?.value).toBe("$0.50");
    expect(model.rows.find((row) => row.label === "You'll Receive")?.value).toBe("$96.35");
    expect(model.rows.find((row) => row.label === "Destination")?.value).toBe("Chase •••• 4321");
  });

  it("disables confirm without a bank account", () => {
    const model = createConfirmWithdrawalModel({
      xrpAmount: 10,
      rate: 1.5,
      bankAccount: null,
      loading: false,
      error: null,
    });

    expect(model.actions.canConfirm).toBe(false);
  });

  it("disables confirm while loading and shows submitting copy", () => {
    const model = createConfirmWithdrawalModel({
      xrpAmount: 10,
      rate: 1.5,
      bankAccount,
      loading: true,
      error: null,
    });

    expect(model.actions.canConfirm).toBe(false);
    expect(model.actions.confirmLabel).toBe("Submitting…");
  });

  it("preserves error state", () => {
    const model = createConfirmWithdrawalModel({
      xrpAmount: 10,
      rate: 1.5,
      bankAccount,
      loading: false,
      error: "Unable to submit withdrawal.",
    });

    expect(model.state.error).toBe("Unable to submit withdrawal.");
  });
});
