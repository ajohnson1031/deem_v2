import { describe, expect, it } from "vitest";

import {
  adminEventCategoryLabel,
  adminEventSubtitle,
  adminEventSummaryCount,
  adminEventTitle,
} from "../adminEventLogFormat";

describe("admin event log format", () => {
  it("labels categories", () => {
    expect(adminEventCategoryLabel("all")).toBe("All");
    expect(adminEventCategoryLabel("provider")).toBe("Provider");
    expect(adminEventCategoryLabel("error")).toBe("Errors");
  });

  it("builds event titles", () => {
    expect(
      adminEventTitle({
        type: "PROVIDER_CALL",
        category: "provider",
      } as any),
    ).toBe("Provider: PROVIDER_CALL");
  });

  it("prefers reconciliation metadata in subtitle", () => {
    expect(
      adminEventSubtitle({
        type: "PROVIDER_CALL",
        provider: "payout",
        op: "ach_payout",
        result: "fail",
        providerRef: "ach_ref_123",
        reason: "PAYOUT_REJECTED",
      } as any),
    ).toBe(
      "Provider payout · Op ach_payout · Result fail · Ref ach_ref_123 · Reason PAYOUT_REJECTED",
    );
  });

  it("summarizes counts", () => {
    expect(adminEventSummaryCount({ provider: 2, ledger: 1 })).toBe("3 events");
    expect(adminEventSummaryCount({ error: 1 })).toBe("1 event");
  });
});
