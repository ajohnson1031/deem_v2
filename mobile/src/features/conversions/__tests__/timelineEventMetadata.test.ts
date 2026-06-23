import { describe, expect, it } from "vitest";

import {
  eventCountLabel,
  firstFailureReason,
  firstProviderRef,
  firstTimelineValue,
} from "../timeline/timelineEventMetadata";

describe("timeline event metadata", () => {
  it("reads direct values first", () => {
    expect(
      firstTimelineValue(
        [
          {
            providerRef: "direct_ref",
            details: { providerRef: "details_ref" },
            payload: { providerRef: "payload_ref" },
          } as any,
        ],
        "providerRef",
      ),
    ).toBe("direct_ref");
  });

  it("reads values from normalized step details", () => {
    expect(
      firstProviderRef([
        {
          type: "STEP_DONE_PAYOUT",
          kind: "step",
          step: "PAYOUT",
          details: { providerRef: "ach_ref_123" },
        } as any,
      ]),
    ).toBe("ach_ref_123");
  });

  it("reads values from misc payload", () => {
    expect(
      firstTimelineValue(
        [
          {
            type: "UNKNOWN_EVENT",
            kind: "misc",
            payload: { msg: "From payload" },
          } as any,
        ],
        "msg",
      ),
    ).toBe("From payload");
  });

  it("finds failure reason from reason, error, message, or msg", () => {
    expect(
      firstFailureReason([
        {
          type: "FAILED",
          kind: "error",
          reason: "PAYOUT_FAILED",
        } as any,
      ]),
    ).toBe("PAYOUT_FAILED");

    expect(
      firstFailureReason([
        {
          type: "JOB_FAILED",
          kind: "job_error",
          error: "Worker failed",
        } as any,
      ]),
    ).toBe("Worker failed");

    expect(
      firstFailureReason([
        {
          type: "WAITING_FOR_BANK",
          kind: "action",
          msg: "Attach bank.",
        } as any,
      ]),
    ).toBe("Attach bank.");
  });

  it("formats event counts", () => {
    expect(eventCountLabel(1)).toBe("1 event");
    expect(eventCountLabel(2)).toBe("2 events");
  });
});
