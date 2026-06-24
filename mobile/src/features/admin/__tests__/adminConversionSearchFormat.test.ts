import { describe, expect, it } from "vitest";

import {
  adminDateRangeFilterLabel,
  adminFailureFilterLabel,
  adminProviderFilterLabel,
  adminSearchAmount,
  adminSearchStatusLabel,
  adminSearchSubtitle,
  adminSearchTitle,
} from "../adminConversionSearchFormat";

describe("admin conversion search format", () => {
  it("prefers display status for title", () => {
    expect(
      adminSearchTitle({
        status: "PAYOUT_PENDING",
        displayStatus: "Sending payout",
      } as any),
    ).toBe("Sending payout");
  });

  it("builds useful subtitles", () => {
    expect(
      adminSearchSubtitle({
        userId: "user_123",
        user: { email: "aaron@example.com" },
        giftCard: { brand: "Visa" },
      } as any),
    ).toBe("aaron@example.com · Visa");
  });

  it("includes failure reason in subtitle", () => {
    expect(
      adminSearchSubtitle({
        userId: "user_123",
        failureReason: "PAYOUT_FAILED",
      } as any),
    ).toBe("user_123 · Failure: PAYOUT_FAILED");
  });

  it("formats amount fallback", () => {
    expect(adminSearchAmount({ netAmount: { cents: 2301, currency: "USD" } } as any)).toBe(
      "$23.01",
    );
    expect(adminSearchAmount({ sourceAmount: { cents: 2500, currency: "USD" } } as any)).toBe(
      "$25.00",
    );
  });

  it("formats status filters", () => {
    expect(adminSearchStatusLabel("all")).toBe("All");
    expect(adminSearchStatusLabel("PAYOUT_PENDING")).toBe("Payout Pending");
  });

  it("formats provider filters", () => {
    expect(adminProviderFilterLabel("all")).toBe("All providers");
    expect(adminProviderFilterLabel("giftcard")).toBe("Gift card");
    expect(adminProviderFilterLabel("crypto")).toBe("Crypto");
    expect(adminProviderFilterLabel("payout")).toBe("Payout");
  });

  it("formats failure filters", () => {
    expect(adminFailureFilterLabel("all")).toBe("All outcomes");
    expect(adminFailureFilterLabel("failed_only")).toBe("Failed only");
    expect(adminFailureFilterLabel("non_failed")).toBe("Hide failed");
  });

  it("formats date range filters", () => {
    expect(adminDateRangeFilterLabel("all")).toBe("All dates");
    expect(adminDateRangeFilterLabel("today")).toBe("Today");
    expect(adminDateRangeFilterLabel("last_7_days")).toBe("Last 7 days");
    expect(adminDateRangeFilterLabel("last_30_days")).toBe("Last 30 days");
  });
});
