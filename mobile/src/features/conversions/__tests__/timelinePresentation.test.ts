import { describe, expect, it } from "vitest";

import { buildTimelinePresentation } from "../timeline/timelinePresentation";

describe("timeline presentation", () => {
  it("groups raw processing events into user-facing milestones", () => {
    const result = buildTimelinePresentation([
      {
        id: "evt_1",
        type: "STATUS_CHANGED",
        kind: "status",
        to: "USER_CONFIRMED",
        at: "2026-06-19T12:00:00.000Z",
      },
      {
        id: "evt_2",
        type: "STEP_DONE_VALUE_CAPTURE",
        kind: "step",
        step: "VALUE_CAPTURE",
        at: "2026-06-19T12:01:00.000Z",
      },
      {
        id: "evt_3",
        type: "STEP_DONE_XRP_BUY",
        kind: "step",
        step: "XRP_BUY",
        at: "2026-06-19T12:02:00.000Z",
      },
    ] as any);

    expect(result.map((item) => item.key)).toEqual([
      "CONVERSION_CONFIRMED",
      "VALUE_CAPTURE",
      "XRP_PURCHASE",
    ]);
  });

  it("deduplicates multiple events into the same milestone", () => {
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

  it("maps failures to failure milestone", () => {
    const result = buildTimelinePresentation([
      {
        id: "evt_1",
        type: "FAILED",
        kind: "error",
        reason: "PAYOUT_FAILED",
        at: "2026-06-19T12:04:00.000Z",
      },
    ] as any);

    expect(result[0]).toEqual(
      expect.objectContaining({
        key: "FAILURE",
        title: "Processing failed",
        tone: "bad",
      }),
    );
  });
});
