import { describe, expect, it } from "vitest";

import { adminErrorMessage } from "../adminErrorState";
import copy from "../adminErrorStateCopy.json";

describe("admin error state copy", () => {
  it("contains search error copy", () => {
    expect(copy.search.title).toBeTruthy();
    expect(copy.search.fallbackMessage).toBeTruthy();
    expect(copy.search.primaryLabel).toBeTruthy();
  });

  it("contains detail error copy", () => {
    expect(copy.detail.title).toBeTruthy();
    expect(copy.detail.fallbackMessage).toBeTruthy();
    expect(copy.detail.primaryLabel).toBeTruthy();
    expect(copy.detail.secondaryLabel).toBeTruthy();
  });

  it("contains events error copy", () => {
    expect(copy.events.title).toBeTruthy();
    expect(copy.events.fallbackMessage).toBeTruthy();
    expect(copy.events.primaryLabel).toBeTruthy();
    expect(copy.events.secondaryLabel).toBeTruthy();
  });

  it("uses provided error text first", () => {
    expect(adminErrorMessage("Network failed", "search")).toBe("Network failed");
  });

  it("falls back to scoped copy", () => {
    expect(adminErrorMessage("", "events")).toBe(copy.events.fallbackMessage);
    expect(adminErrorMessage(null, "detail")).toBe(copy.detail.fallbackMessage);
  });
});
