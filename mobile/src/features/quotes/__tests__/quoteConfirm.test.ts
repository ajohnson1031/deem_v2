import { describe, expect, it } from "vitest";

import { centsFromUsdString, formatUsdFromCents, validateQuoteRequest } from "../quoteConfirm";

describe("quoteConfirm", () => {
  it("parses USD strings into cents", () => {
    expect(centsFromUsdString("25.00")).toBe(2500);
    expect(centsFromUsdString("$10.5")).toBe(1050);
    expect(centsFromUsdString("abc")).toBe(0);
  });

  it("formats cents into USD", () => {
    expect(formatUsdFromCents(2500)).toBe("$25.00");
    expect(formatUsdFromCents(199)).toBe("$1.99");
    expect(formatUsdFromCents(null)).toBe("—");
  });

  it("rejects missing gift card", () => {
    const result = validateQuoteRequest({
      giftCardId: "",
      amountCents: 2500,
    });

    expect(result.ok).toBe(false);

    if (!result.ok) {
      expect(result.error.title).toBe("Missing gift card");
    }
  });

  it("rejects amounts below the minimum", () => {
    const result = validateQuoteRequest({
      giftCardId: "gc_123",
      amountCents: 999,
    });

    expect(result.ok).toBe(false);

    if (!result.ok) {
      expect(result.error.title).toBe("Amount below minimum");
      expect(result.error.message).toContain("$10.00");
    }
  });

  it("rejects amounts above the maximum", () => {
    const result = validateQuoteRequest({
      giftCardId: "gc_123",
      amountCents: 25001,
    });

    expect(result.ok).toBe(false);

    if (!result.ok) {
      expect(result.error.title).toBe("Amount above maximum");
      expect(result.error.message).toContain("$250.00");
    }
  });

  it("accepts valid quote requests", () => {
    expect(
      validateQuoteRequest({
        giftCardId: "gc_123",
        amountCents: 2500,
      }),
    ).toEqual({ ok: true });
  });
});
