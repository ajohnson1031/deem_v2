import { describe, expect, it } from "vitest";

import type { BankAccountDto } from "@/src/lib/contracts";

import { createWithdrawModel, resolveWithdrawEntry } from "../withdraw.model";

const balance = {
  wallet: {
    id: "wallet-1",
    xrp: 145.28,
    xrpDrops: "145280000",
  },
};

// displayLabel mirrors the real backend's bankDisplay() shape: "<provider> <masked>".
const oneBankAccount: BankAccountDto[] = [
  {
    id: "bank-1",
    provider: "Chase",
    displayLabel: "Chase •••• 4321",
    masked: "•••• 4321",
    isPrimary: true,
  },
];

const twoBankAccounts: BankAccountDto[] = [
  ...oneBankAccount,
  {
    id: "bank-2",
    provider: "Wells Fargo",
    displayLabel: "Wells Fargo •••• 9876",
    masked: "•••• 9876",
    isPrimary: false,
  },
];

describe("createWithdrawModel", () => {
  it("creates the SSOT withdraw screen contract with XRP as the primary amount", () => {
    const model = createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "72.64",
      selectedShortcut: "50",
      bankAccounts: oneBankAccount,
      loading: false,
      error: null,
    });

    expect(model.title).toBe("Withdraw");
    expect(model.available.xrpValue).toBe("145.28 XRP");
    expect(model.available.usdValue).toBe("$96.85"); // 145.28 / 1.5
    expect(model.amount.value).toBe("72.64");
    expect(model.amount.validationMessage).toBeNull();
    expect(model.selectedXrpAmount).toBeCloseTo(72.64);
    expect(model.destination?.label).toBe("Chase");
    expect(model.destination?.helper).toBe("•••• 4321 · Primary");
    expect(model.destination?.tappable).toBe(false); // only one account
    expect(model.actions.reviewLabel).toBe("Review Withdrawal");
    expect(model.actions.canReview).toBe(true);
    expect(model.shortcuts.map((shortcut) => shortcut.label)).toEqual(["25%", "50%", "75%", "Max"]);
    expect(model.shortcuts.find((shortcut) => shortcut.key === "50")?.selected).toBe(true);
  });

  it("makes the destination row tappable only with 2+ linked accounts", () => {
    const model = createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "10",
      bankAccounts: twoBankAccounts,
      loading: false,
      error: null,
    });

    expect(model.destination?.tappable).toBe(true);
  });

  it("shows amount-required copy when amount is empty", () => {
    const model = createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "",
      bankAccounts: oneBankAccount,
      loading: false,
      error: null,
    });

    expect(model.amount.validationMessage).toBe("Enter an amount greater than 0.");
    expect(model.actions.canReview).toBe(false);
  });

  it("shows available-balance copy when amount exceeds balance", () => {
    const model = createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "99999",
      bankAccounts: oneBankAccount,
      loading: false,
      error: null,
    });

    expect(model.amount.validationMessage).toBe("Amount exceeds your available balance.");
    expect(model.actions.canReview).toBe(false);
  });

  it("requires a bank account before allowing review", () => {
    const model = createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "10",
      bankAccounts: [],
      loading: false,
      error: null,
    });

    expect(model.destination).toBeNull();
    expect(model.actions.canReview).toBe(false);
    expect(model.actions.disabledReason).toBe("Link a bank account to continue.");
  });

  it("disables review when loading", () => {
    const model = createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "50",
      bankAccounts: oneBankAccount,
      loading: true,
      error: null,
    });

    expect(model.actions.reviewLabel).toBe("Preparing…");
    expect(model.actions.canReview).toBe(false);
  });

  it("preserves error state for recovery UI", () => {
    const model = createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "50",
      bankAccounts: oneBankAccount,
      loading: false,
      error: "Unable to prepare withdrawal review.",
    });

    expect(model.state.error).toBe("Unable to prepare withdrawal review.");
  });

  it("respects an explicitly selected bank account over the primary one", () => {
    const model = createWithdrawModel({
      balance,
      rate: 1.5,
      xrpAmount: "10",
      bankAccounts: twoBankAccounts,
      selectedBankAccountId: "bank-2",
      loading: false,
      error: null,
    });

    expect(model.destination?.label).toBe("Wells Fargo");
    expect(model.selectedBankAccountId).toBe("bank-2");
  });

  describe("amount validation boundaries", () => {
    it("rejects exactly $0", () => {
      const model = createWithdrawModel({
        balance,
        rate: 1.5,
        xrpAmount: "0",
        bankAccounts: oneBankAccount,
        loading: false,
        error: null,
      });

      expect(model.amount.validationMessage).toBe("Enter an amount greater than 0.");
      expect(model.actions.canReview).toBe(false);
    });

    it("accepts exactly the full available balance", () => {
      const model = createWithdrawModel({
        balance,
        rate: 1.5,
        xrpAmount: "145.28",
        bankAccounts: oneBankAccount,
        loading: false,
        error: null,
      });

      expect(model.amount.validationMessage).toBeNull();
      expect(model.actions.canReview).toBe(true);
    });

    it("rejects an amount even fractionally over the available balance", () => {
      const model = createWithdrawModel({
        balance,
        rate: 1.5,
        xrpAmount: "145.29",
        bankAccounts: oneBankAccount,
        loading: false,
        error: null,
      });

      expect(model.amount.validationMessage).toBe("Amount exceeds your available balance.");
      expect(model.actions.canReview).toBe(false);
    });
  });
});

describe("resolveWithdrawEntry", () => {
  it("checks identity verification first, before bank-link state", () => {
    // Unverified AND unlinked should land on verification, not Link Account —
    // verification is the outer gate regardless of what else is missing.
    expect(resolveWithdrawEntry({ kycStatus: "UNVERIFIED", bankAccountCount: 0 })).toBe("verify");
  });

  it("still routes to verification when unverified but a bank is already linked", () => {
    expect(resolveWithdrawEntry({ kycStatus: "PENDING", bankAccountCount: 1 })).toBe("verify");
  });

  it("routes to Link Account once verified but nothing is linked", () => {
    expect(resolveWithdrawEntry({ kycStatus: "VERIFIED", bankAccountCount: 0 })).toBe("link");
  });

  it("routes straight to Amount once verified and linked", () => {
    expect(resolveWithdrawEntry({ kycStatus: "VERIFIED", bankAccountCount: 1 })).toBe("amount");
  });
});
