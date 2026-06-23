import { describe, expect, it } from "vitest";

import { getBankResumeContext, getBankResumeCopy, isBankResumeFlow } from "../bankResume";

describe("bank resume copy", () => {
  it("detects paused conversion resume context", () => {
    expect(getBankResumeContext({ conversionId: "conv_123" })).toBe("conversion");
    expect(isBankResumeFlow({ conversionId: "conv_123" })).toBe(true);
  });

  it("detects return-to-quote context", () => {
    expect(getBankResumeContext({ returnToQuote: "1" })).toBe("quote");
    expect(isBankResumeFlow({ returnToQuote: "1" })).toBe(false);
  });

  it("falls back to default context", () => {
    expect(getBankResumeContext({})).toBe("default");
  });

  it("returns resume-specific CTA copy", () => {
    expect(getBankResumeCopy({ conversionId: "conv_123" })).toEqual(
      expect.objectContaining({
        title: "Resume payout",
        buttonLabel: "Link bank and resume payout",
      }),
    );
  });
});
