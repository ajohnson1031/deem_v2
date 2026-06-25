import { describe, expect, it } from "vitest";

import copy from "../adminLoadingStateCopy.json";

describe("admin loading state copy", () => {
  it("contains search loading copy", () => {
    expect(copy.search.message).toBeTruthy();
  });

  it("contains detail loading copy", () => {
    expect(copy.detail.message).toBeTruthy();
  });

  it("contains event log loading copy", () => {
    expect(copy.events.message).toBeTruthy();
  });
});
