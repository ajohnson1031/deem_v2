import { describe, expect, it } from "vitest";

import type { ConversionTimelineItem, ConversionTimelineResponse } from "@/src/lib/contracts";
import { buildTimelinePresentation } from "../timeline/timelinePresentation";

function event(overrides: ConversionTimelineItem): ConversionTimelineItem {
  return {
    id: "evt_default",
    at: "2026-06-19T12:00:00.000Z",
    ...overrides,
  };
}

describe("timeline API DTO presentation", () => {
  it("handles the normalized /conversions/:id/timeline happy-path DTO shape", () => {
    const response: ConversionTimelineResponse = {
      conversion: {
        id: "conv_123",
        status: "COMPLETED",
        displayStatus: "Completed",
        isTerminal: true,
        requiresBank: false,
      },
      timeline: [
        event({
          id: "evt_1",
          type: "STATUS_CHANGED",
          kind: "status",
          from: null,
          to: "USER_CONFIRMED",
          at: "2026-06-19T12:00:00.000Z",
        }),
        event({
          id: "evt_2",
          type: "STEP_DONE_KYC",
          kind: "step",
          step: "KYC",
          details: {},
          at: "2026-06-19T12:00:10.000Z",
        }),
        event({
          id: "evt_3",
          type: "STATUS_CHANGED",
          kind: "status",
          from: "USER_CONFIRMED",
          to: "VALUE_CAPTURE_PENDING",
          at: "2026-06-19T12:00:20.000Z",
        }),
        event({
          id: "evt_4",
          type: "PROVIDER_CALL",
          kind: "provider",
          provider: "giftcard",
          op: "capture_value",
          result: "ok",
          providerRef: "gc_ref_123",
          reason: null,
          at: "2026-06-19T12:01:00.000Z",
        }),
        event({
          id: "evt_5",
          type: "STEP_DONE_VALUE_CAPTURE",
          kind: "step",
          step: "VALUE_CAPTURE",
          details: { providerRef: "gc_ref_123" },
          at: "2026-06-19T12:01:10.000Z",
        }),
        event({
          id: "evt_6",
          type: "PROVIDER_CALL",
          kind: "provider",
          provider: "crypto",
          op: "buy_xrp",
          result: "ok",
          providerRef: "buy_ref_123",
          reason: null,
          at: "2026-06-19T12:02:00.000Z",
        }),
        event({
          id: "evt_7",
          type: "STEP_DONE_XRP_BUY",
          kind: "step",
          step: "XRP_BUY",
          details: { providerRef: "buy_ref_123" },
          at: "2026-06-19T12:02:10.000Z",
        }),
        event({
          id: "evt_8",
          type: "LEDGER",
          kind: "ledger",
          op: "CREDIT",
          drops: "34515000",
          at: "2026-06-19T12:02:20.000Z",
        }),
        event({
          id: "evt_9",
          type: "PROVIDER_CALL",
          kind: "provider",
          provider: "crypto",
          op: "sell_xrp",
          result: "ok",
          providerRef: "sell_ref_123",
          reason: null,
          at: "2026-06-19T12:03:00.000Z",
        }),
        event({
          id: "evt_10",
          type: "STEP_DONE_XRP_SELL",
          kind: "step",
          step: "XRP_SELL",
          details: { providerRef: "sell_ref_123" },
          at: "2026-06-19T12:03:10.000Z",
        }),
        event({
          id: "evt_11",
          type: "PROVIDER_CALL",
          kind: "provider",
          provider: "payout",
          op: "ach_payout",
          result: "ok",
          providerRef: "ach_ref_123",
          reason: null,
          at: "2026-06-19T12:04:00.000Z",
        }),
        event({
          id: "evt_12",
          type: "STEP_DONE_PAYOUT",
          kind: "step",
          step: "PAYOUT",
          details: { providerRef: "ach_ref_123" },
          at: "2026-06-19T12:04:10.000Z",
        }),
      ],
    };

    const result = buildTimelinePresentation(response.timeline);

    expect(result.map((item) => item.key)).toEqual([
      "KYC_VERIFIED",
      "CONVERSION_CONFIRMED",
      "VALUE_CAPTURE",
      "XRP_PURCHASE",
      "LEDGER",
      "OFFRAMP",
      "PAYOUT",
    ]);
  });

  it("handles the normalized WAITING_FOR_BANK DTO shape", () => {
    const result = buildTimelinePresentation([
      event({
        id: "evt_waiting",
        type: "WAITING_FOR_BANK",
        kind: "action",
        msg: "Attach a bank account to cash out.",
        at: "2026-06-19T12:04:00.000Z",
      }),
    ]);

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(
      expect.objectContaining({
        key: "ACTION_REQUIRED",
        title: "Action required",
        tone: "warn",
      }),
    );
  });

  it("handles normalized FAILED and JOB_FAILED DTO shapes", () => {
    const result = buildTimelinePresentation([
      event({
        id: "evt_failed",
        type: "FAILED",
        kind: "error",
        reason: "PAYOUT_FAILED",
        at: "2026-06-19T12:04:00.000Z",
      }),
      event({
        id: "evt_job_failed",
        type: "JOB_FAILED",
        kind: "job_error",
        error: "Worker failed",
        at: "2026-06-19T12:04:10.000Z",
      }),
    ]);

    expect(result).toHaveLength(1);
    expect(result[0].key).toBe("FAILURE");
    expect(result[0].events).toHaveLength(2);
    expect(result[0].at).toBe("2026-06-19T12:04:10.000Z");
  });

  it("handles normalized misc events with payload", () => {
    const result = buildTimelinePresentation([
      event({
        id: "evt_misc",
        type: "UNKNOWN_EVENT",
        kind: "misc",
        payload: { hello: "world" },
        at: "2026-06-19T12:05:00.000Z",
      }),
    ]);

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(
      expect.objectContaining({
        key: "PROCESSING",
        title: "Processing update",
        tone: "neutral",
      }),
    );
  });
});
