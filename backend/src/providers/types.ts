import type { Prisma } from "@prisma/client";

export type ProviderName = "giftcard" | "crypto" | "payout" | "kyc";

export type ProviderOperation =
  | "capture_value"
  | "buy_xrp"
  | "sell_xrp"
  | "ach_payout"
  | "ensure_verified";

export type ProviderSuccessResult<TExtra extends Record<string, unknown> = Record<string, never>> =
  TExtra & {
    ok: true;
    providerRef?: string;
  };

export type ProviderFailureResult = {
  ok: false;
  reason: string;
};

export type ProviderResult<TExtra extends Record<string, unknown> = Record<string, never>> =
  | ProviderSuccessResult<TExtra>
  | ProviderFailureResult;

export type ProviderCallEventInput = {
  provider: ProviderName;
  op: ProviderOperation;
  result: ProviderResult<Record<string, unknown>>;
};

export function providerCallPayload({
  provider,
  op,
  result,
}: ProviderCallEventInput): Prisma.InputJsonObject {
  return {
    provider,
    op,
    result: result.ok ? "ok" : "fail",
    providerRef: result.ok ? result.providerRef : undefined,
    reason: result.ok ? undefined : result.reason,
  };
}
