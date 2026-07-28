import { describe, expect, it } from "vitest";

import { canQueryDuplicate, checkBalanceSufficiency, MOCK_BALANCE_CENTS } from "../logic.js";

describe("canQueryDuplicate", () => {
  it("requires both brand and last4", () => {
    expect(canQueryDuplicate("Visa", "1234")).toBe(true);
    expect(canQueryDuplicate(undefined, "1234")).toBe(false);
    expect(canQueryDuplicate("Visa", undefined)).toBe(false);
    expect(canQueryDuplicate(undefined, undefined)).toBe(false);
  });

  it("treats empty strings as missing", () => {
    expect(canQueryDuplicate("", "1234")).toBe(false);
    expect(canQueryDuplicate("Visa", "")).toBe(false);
  });

  it("treats null as missing", () => {
    expect(canQueryDuplicate(null, "1234")).toBe(false);
    expect(canQueryDuplicate("Visa", null)).toBe(false);
  });
});

describe("checkBalanceSufficiency", () => {
  it("rejects when the balance has never been checked", () => {
    const result = checkBalanceSufficiency(null, 1000);

    expect(result.ok).toBe(false);
    expect(result.ok === false && result.reason).toBe("BALANCE_UNKNOWN");
  });

  it("rejects when the requested amount exceeds the balance", () => {
    const result = checkBalanceSufficiency(1000, 1001);

    expect(result.ok).toBe(false);
    expect(result.ok === false && result.reason).toBe("INSUFFICIENT_BALANCE");
  });

  it("allows an amount equal to the full balance", () => {
    expect(checkBalanceSufficiency(1000, 1000)).toEqual({ ok: true });
  });

  it("allows a partial amount under the balance", () => {
    expect(checkBalanceSufficiency(MOCK_BALANCE_CENTS, 500)).toEqual({ ok: true });
  });
});
