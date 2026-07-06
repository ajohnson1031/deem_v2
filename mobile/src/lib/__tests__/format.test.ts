import { describe, expect, it } from "vitest";

import { formatDateTime, formatUsd, formatXrp, prettifyStatus } from "../format";

describe("format helpers", () => {
  it("formats USD cents", () => {
    expect(formatUsd(2500)).toBe("$25.00");
    expect(formatUsd(null)).toBe("—");
  });

  it("formats XRP values", () => {
    expect(formatXrp(34.515)).toBe("34.52 XRP");
    expect(formatXrp("not-a-number")).toBe("not-a-number");
    expect(formatXrp(null)).toBe("—");
  });

  it("prettifies status values", () => {
    expect(prettifyStatus("USER_CONFIRMED")).toBe("User Confirmed");
    expect(prettifyStatus(null)).toBe("Unknown");
  });

  it("keeps non-ISO display dates intact", () => {
    expect(formatDateTime("Today, 10:14 AM")).toBe("Today, 10:14 AM");
  });

  it("uses fallback for missing dates", () => {
    expect(formatDateTime(null)).toBe("—");
  });
});
