import { describe, expect, it } from "vitest";

import { getKycDisplayStatus } from "../logic.js";

describe("getKycDisplayStatus", () => {
  it("marks NOT_STARTED and PENDING as non-terminal", () => {
    expect(getKycDisplayStatus("NOT_STARTED").isTerminal).toBe(false);
    expect(getKycDisplayStatus("PENDING").isTerminal).toBe(false);
  });

  it("marks VERIFIED and REJECTED as terminal", () => {
    expect(getKycDisplayStatus("VERIFIED").isTerminal).toBe(true);
    expect(getKycDisplayStatus("REJECTED").isTerminal).toBe(true);
  });

  it("includes the rejection reason in the display status when provided", () => {
    const rejected = getKycDisplayStatus("REJECTED", "KYC_ID_UNREADABLE");
    expect(rejected.displayStatus).toContain("KYC_ID_UNREADABLE");
  });

  it("falls back to a generic message when no rejection reason is given", () => {
    const rejected = getKycDisplayStatus("REJECTED");
    expect(rejected.displayStatus).toBe("Needs more info");
  });

  it("defaults unknown statuses to NOT_STARTED's display", () => {
    expect(getKycDisplayStatus("something-unexpected")).toEqual({
      displayStatus: "Not started",
      isTerminal: false,
    });
  });
});
