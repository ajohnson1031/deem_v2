import { describe, expect, it } from "vitest";

import { buildTimelinePresentation } from "../timeline/timelinePresentation";

describe("timeline presentation", () => {
  it("groups the full happy-path worker event set into user-facing milestones", () => {
    const result = buildTimelinePresentation([
      {
        id: "evt_1",
        type: "STEP_DONE_KYC",
        kind: "step",
        step: "KYC",
        at: "2026-06-19T12:00:00.000Z",
      },
      {
        id: "evt_2",
        type: "STATUS_CHANGED",
        kind: "status",
        to: "USER_CONFIRMED",
        at: "2026-06-19T12:00:10.000Z",
      },
      {
        id: "evt_3",
        type: "PROVIDER_CALL",
        kind: "provider",
        op: "capture_value",
        result: "ok",
        at: "2026-06-19T12:01:00.000Z",
      },
      {
        id: "evt_4",
        type: "STEP_DONE_VALUE_CAPTURE",
        kind: "step",
        step: "VALUE_CAPTURE",
        at: "2026-06-19T12:01:10.000Z",
      },
      {
        id: "evt_5",
        type: "PROVIDER_CALL",
        kind: "provider",
        op: "buy_xrp",
        result: "ok",
        at: "2026-06-19T12:02:00.000Z",
      },
      {
        id: "evt_6",
        type: "STEP_DONE_XRP_BUY",
        kind: "step",
        step: "XRP_BUY",
        at: "2026-06-19T12:02:10.000Z",
      },
      {
        id: "evt_7",
        type: "LEDGER",
        kind: "ledger",
        op: "CREDIT",
        at: "2026-06-19T12:02:20.000Z",
      },
      {
        id: "evt_8",
        type: "PROVIDER_CALL",
        kind: "provider",
        op: "sell_xrp",
        result: "ok",
        at: "2026-06-19T12:03:00.000Z",
      },
      {
        id: "evt_9",
        type: "STEP_DONE_XRP_SELL",
        kind: "step",
        step: "XRP_SELL",
        at: "2026-06-19T12:03:10.000Z",
      },
      {
        id: "evt_10",
        type: "PROVIDER_CALL",
        kind: "provider",
        op: "ach_payout",
        result: "ok",
        at: "2026-06-19T12:04:00.000Z",
      },
      {
        id: "evt_11",
        type: "STEP_DONE_PAYOUT",
        kind: "step",
        step: "PAYOUT",
        at: "2026-06-19T12:04:10.000Z",
      },
      {
        id: "evt_12",
        type: "JOB_COMPLETED",
        kind: "misc",
        at: "2026-06-19T12:04:20.000Z",
      },
    ] as any);

    expect(result.map((item) => item.key)).toEqual([
      "KYC_VERIFIED",
      "CONVERSION_CONFIRMED",
      "VALUE_CAPTURE",
      "XRP_PURCHASE",
      "LEDGER",
      "OFFRAMP",
      "PAYOUT",
      "JOB",
    ]);
  });

  it("deduplicates multiple events into the same milestone and keeps latest timestamp", () => {
    const result = buildTimelinePresentation([
      {
        id: "evt_1",
        type: "STATUS_CHANGED",
        kind: "status",
        to: "XRP_PURCHASE_PENDING",
        at: "2026-06-19T12:01:00.000Z",
      },
      {
        id: "evt_2",
        type: "PROVIDER_CALL",
        kind: "provider",
        op: "buy_xrp",
        result: "ok",
        at: "2026-06-19T12:02:00.000Z",
      },
      {
        id: "evt_3",
        type: "STEP_DONE_XRP_BUY",
        kind: "step",
        step: "XRP_BUY",
        at: "2026-06-19T12:03:00.000Z",
      },
    ] as any);

    expect(result).toHaveLength(1);
    expect(result[0].key).toBe("XRP_PURCHASE");
    expect(result[0].events).toHaveLength(3);
    expect(result[0].at).toBe("2026-06-19T12:03:00.000Z");
  });

  it("maps waiting for bank to action required", () => {
    const result = buildTimelinePresentation([
      {
        id: "evt_1",
        type: "WAITING_FOR_BANK",
        kind: "action",
        at: "2026-06-19T12:04:00.000Z",
      },
    ] as any);

    expect(result[0]).toEqual(
      expect.objectContaining({
        key: "ACTION_REQUIRED",
        title: "Action required",
        tone: "warn",
      }),
    );
  });

  it("maps provider failures and explicit failure events to one failure milestone", () => {
    const result = buildTimelinePresentation([
      {
        id: "evt_1",
        type: "PROVIDER_CALL",
        kind: "provider",
        op: "ach_payout",
        result: "fail",
        reason: "PAYOUT_REJECTED",
        at: "2026-06-19T12:04:00.000Z",
      },
      {
        id: "evt_2",
        type: "FAILED",
        kind: "error",
        reason: "PAYOUT_FAILED",
        at: "2026-06-19T12:04:10.000Z",
      },
      {
        id: "evt_3",
        type: "JOB_FAILED",
        kind: "job_error",
        error: "Worker failed",
        at: "2026-06-19T12:04:20.000Z",
      },
    ] as any);

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(
      expect.objectContaining({
        key: "FAILURE",
        title: "Processing failed",
        tone: "bad",
      }),
    );
    expect(result[0].events).toHaveLength(3);
  });

  it("maps worker warnings and unknown events safely", () => {
    const result = buildTimelinePresentation([
      {
        id: "evt_1",
        type: "WARN",
        kind: "misc",
        msg: "Unhandled status",
        at: "2026-06-19T12:04:00.000Z",
      },
      {
        id: "evt_2",
        type: "SOMETHING_ELSE",
        kind: "misc",
        at: "2026-06-19T12:04:20.000Z",
      },
    ] as any);

    expect(result.map((item) => item.key)).toEqual(["WARN", "PROCESSING"]);
  });
});
