import { describe, expect, it } from "vitest";

import copy from "../adminEmptyStateCopy.json";

describe("admin empty state copy", () => {
  it("contains search copy", () => {
    expect(copy.search.noResultsTitle).toBeTruthy();
    expect(copy.search.noResultsDescription).toBeTruthy();
  });

  it("contains events copy", () => {
    expect(copy.events.noEventsTitle).toBeTruthy();
    expect(copy.events.noEventsDescription).toBeTruthy();
  });

  it("contains detail copy", () => {
    expect(copy.detail.missingTitle).toBeTruthy();
    expect(copy.detail.missingDescription).toBeTruthy();
  });
});
