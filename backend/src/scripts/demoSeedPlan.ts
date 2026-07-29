export type DemoConversionScenario =
  "completed" | "paused_for_bank" | "failed_payout" | "failed_crypto_buy" | "processing";

export type DemoSeedConversion = {
  id: string;
  scenario: DemoConversionScenario;
  userId: string;
  giftCardId: string;
  bankAccountId?: string | null;
  quoteId: string;
  status: "COMPLETED" | "PAYOUT_PENDING" | "FAILED" | "XRP_PURCHASE_PENDING";
  sourceAmountUsd: number;
  feesUsd: number;
  xrpAmount: string;
  failureReason?: string | null;
  events: {
    type: string;
    payload: Record<string, unknown>;
  }[];
};

export const DEMO_USER_ID = "demo_user_primary";
export const DEMO_GIFTCARD_ID = "demo_gc_visa_1234";
export const DEMO_BANK_ID = "demo_bank_checking_6789";

// A second, separate demo identity that starts KYC-unverified — signs in
// with a different phone number so the withdraw KYC gate has something to
// demo without disturbing the primary user's VERIFIED status/activity feed.
export const DEMO_KYC_PENDING_USER_ID = "demo_user_kyc_pending";
export const DEMO_KYC_PENDING_BANK_ID = "demo_bank_kyc_pending_4321";

function statusChanged(from: string | null, to: string) {
  return {
    type: "STATUS_CHANGED",
    payload: { from, to },
  };
}

function providerCall(
  provider: "giftcard" | "crypto" | "payout",
  op: string,
  result: "ok" | "fail",
  providerRef: string,
  reason?: string,
) {
  return {
    type: "PROVIDER_CALL",
    payload: {
      provider,
      op,
      result,
      providerRef,
      reason,
    },
  };
}

export function buildDemoSeedPlan(): DemoSeedConversion[] {
  return [
    {
      id: "demo_conv_completed",
      scenario: "completed",
      userId: DEMO_USER_ID,
      giftCardId: DEMO_GIFTCARD_ID,
      bankAccountId: DEMO_BANK_ID,
      quoteId: "demo_quote_completed",
      status: "COMPLETED",
      sourceAmountUsd: 2500,
      feesUsd: 199,
      xrpAmount: "34.515",
      events: [
        statusChanged(null, "USER_CONFIRMED"),
        { type: "STEP_DONE_KYC", payload: { step: "KYC" } },
        providerCall("giftcard", "capture_value", "ok", "demo_gc_ref_completed"),
        { type: "STEP_DONE_VALUE_CAPTURE", payload: { providerRef: "demo_gc_ref_completed" } },
        providerCall("crypto", "buy_xrp", "ok", "demo_buy_ref_completed"),
        { type: "LEDGER", payload: { op: "CREDIT", drops: "34515000" } },
        { type: "STEP_DONE_XRP_BUY", payload: { providerRef: "demo_buy_ref_completed" } },
        providerCall("crypto", "sell_xrp", "ok", "demo_sell_ref_completed"),
        { type: "LEDGER", payload: { op: "DEBIT", drops: "34515000" } },
        { type: "STEP_DONE_XRP_SELL", payload: { providerRef: "demo_sell_ref_completed" } },
        providerCall("payout", "ach_payout", "ok", "demo_payout_ref_completed"),
        { type: "STEP_DONE_PAYOUT", payload: { providerRef: "demo_payout_ref_completed" } },
        statusChanged("PAYOUT_PENDING", "COMPLETED"),
      ],
    },
    {
      id: "demo_conv_paused_for_bank",
      scenario: "paused_for_bank",
      userId: DEMO_USER_ID,
      giftCardId: DEMO_GIFTCARD_ID,
      bankAccountId: null,
      quoteId: "demo_quote_paused",
      status: "PAYOUT_PENDING",
      sourceAmountUsd: 5000,
      feesUsd: 299,
      xrpAmount: "70.515",
      events: [
        statusChanged(null, "USER_CONFIRMED"),
        { type: "STEP_DONE_KYC", payload: { step: "KYC" } },
        providerCall("giftcard", "capture_value", "ok", "demo_gc_ref_paused"),
        { type: "STEP_DONE_VALUE_CAPTURE", payload: { providerRef: "demo_gc_ref_paused" } },
        providerCall("crypto", "buy_xrp", "ok", "demo_buy_ref_paused"),
        { type: "LEDGER", payload: { op: "CREDIT", drops: "70515000" } },
        { type: "STEP_DONE_XRP_BUY", payload: { providerRef: "demo_buy_ref_paused" } },
        providerCall("crypto", "sell_xrp", "ok", "demo_sell_ref_paused"),
        { type: "LEDGER", payload: { op: "DEBIT", drops: "70515000" } },
        { type: "STEP_DONE_XRP_SELL", payload: { providerRef: "demo_sell_ref_paused" } },
        statusChanged("OFFRAMP_PENDING", "PAYOUT_PENDING"),
        { type: "WAITING_FOR_BANK", payload: { msg: "Attach a bank account to cash out." } },
      ],
    },
    {
      id: "demo_conv_failed_payout",
      scenario: "failed_payout",
      userId: DEMO_USER_ID,
      giftCardId: DEMO_GIFTCARD_ID,
      bankAccountId: DEMO_BANK_ID,
      quoteId: "demo_quote_failed_payout",
      status: "FAILED",
      sourceAmountUsd: 7500,
      feesUsd: 399,
      xrpAmount: "106.515",
      failureReason: "PAYOUT_FAILED",
      events: [
        statusChanged(null, "USER_CONFIRMED"),
        { type: "STEP_DONE_KYC", payload: { step: "KYC" } },
        providerCall("giftcard", "capture_value", "ok", "demo_gc_ref_failed_payout"),
        providerCall("crypto", "buy_xrp", "ok", "demo_buy_ref_failed_payout"),
        providerCall("crypto", "sell_xrp", "ok", "demo_sell_ref_failed_payout"),
        providerCall(
          "payout",
          "ach_payout",
          "fail",
          "demo_payout_ref_failed",
          "MOCK_PAYOUT_FAILED",
        ),
        { type: "FAILED", payload: { reason: "PAYOUT_FAILED" } },
      ],
    },
    {
      id: "demo_conv_failed_crypto_buy",
      scenario: "failed_crypto_buy",
      userId: DEMO_USER_ID,
      giftCardId: DEMO_GIFTCARD_ID,
      bankAccountId: DEMO_BANK_ID,
      quoteId: "demo_quote_failed_crypto",
      status: "FAILED",
      sourceAmountUsd: 10000,
      feesUsd: 499,
      xrpAmount: "142.515",
      failureReason: "XRP_PURCHASE_FAILED",
      events: [
        statusChanged(null, "USER_CONFIRMED"),
        { type: "STEP_DONE_KYC", payload: { step: "KYC" } },
        providerCall("giftcard", "capture_value", "ok", "demo_gc_ref_failed_crypto"),
        providerCall("crypto", "buy_xrp", "fail", "demo_buy_ref_failed", "MOCK_CRYPTO_BUY_FAILED"),
        { type: "FAILED", payload: { reason: "XRP_PURCHASE_FAILED" } },
      ],
    },
    {
      id: "demo_conv_processing",
      scenario: "processing",
      userId: DEMO_USER_ID,
      giftCardId: DEMO_GIFTCARD_ID,
      bankAccountId: DEMO_BANK_ID,
      quoteId: "demo_quote_processing",
      status: "XRP_PURCHASE_PENDING",
      sourceAmountUsd: 1500,
      feesUsd: 149,
      xrpAmount: "20.265",
      events: [
        statusChanged(null, "USER_CONFIRMED"),
        { type: "STEP_DONE_KYC", payload: { step: "KYC" } },
        providerCall("giftcard", "capture_value", "ok", "demo_gc_ref_processing"),
        { type: "STEP_DONE_VALUE_CAPTURE", payload: { providerRef: "demo_gc_ref_processing" } },
        statusChanged("VALUE_CAPTURED", "XRP_PURCHASE_PENDING"),
      ],
    },
  ];
}
