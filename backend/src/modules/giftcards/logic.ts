// src/modules/giftcards/logic.ts
//
// Pure helpers for gift-card balance/duplicate rules, kept free of Prisma so
// they're unit-testable without a database.

// Mocked "real" balance a card is discovered to have on its first check —
// there's no actual card-issuer integration here, so this stands in for
// that. Once discovered it's persisted on the GiftCard row and decremented
// by conversions from then on, rather than being re-fabricated every call.
export const MOCK_BALANCE_CENTS = 2500;

// Duplicate detection only makes sense once both identifying fields are
// known — cards added without a brand/last4 (e.g. mid-scan) can't collide.
export function canQueryDuplicate(brand?: string | null, last4?: string | null): boolean {
  return Boolean(brand && last4);
}

export type BalanceSufficiency =
  { ok: true } | { ok: false; reason: "BALANCE_UNKNOWN" | "INSUFFICIENT_BALANCE" };

// A card must have been balance-checked at least once (balanceCents set)
// before it can be quoted against, and the requested amount can't exceed
// what's left.
export function checkBalanceSufficiency(
  balanceCents: number | null,
  amountCents: number,
): BalanceSufficiency {
  if (balanceCents == null) return { ok: false, reason: "BALANCE_UNKNOWN" };
  if (amountCents > balanceCents) return { ok: false, reason: "INSUFFICIENT_BALANCE" };

  return { ok: true };
}
