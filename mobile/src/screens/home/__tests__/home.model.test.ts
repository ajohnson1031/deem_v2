import { describe, expect, it } from "vitest";

import { createHomeModel, getDisplayName, getHomeGreetingEyebrow } from "../home.model";

const wallet = {
  id: "wallet-1",
  xrp: 145.28,
  xrpDrops: 145280000,
};

const activity = [
  {
    id: "activity-visa",
    conversionId: "conversion-visa",
    title: "Visa Gift Card",
    status: "COMPLETED",
    displayStatus: "Completed",
    displaySubtitle: "Today, 9:41 AM",
    isTerminal: true,
    xrpAmount: 102.4,
    updatedAt: "2026-07-06T11:16:57.189Z",
  },
  {
    id: "activity-amazon",
    conversionId: "conversion-amazon",
    title: "Amazon eGift Card",
    status: "PROCESSING",
    displayStatus: "Processing",
    displaySubtitle: "ETA 12m",
    isTerminal: false,
    xrpAmount: 41.2,
    updatedAt: "ETA 12m",
  },
];

describe("getHomeGreetingEyebrow", () => {
  it("uses time-aware greeting copy", () => {
    expect(getHomeGreetingEyebrow(new Date("2026-06-19T09:00:00"))).toBe("Good morning,");
    expect(getHomeGreetingEyebrow(new Date("2026-06-19T13:00:00"))).toBe("Good afternoon,");
    expect(getHomeGreetingEyebrow(new Date("2026-06-19T18:00:00"))).toBe("Good evening,");
    expect(getHomeGreetingEyebrow(new Date("2026-06-19T02:00:00"))).toBe("Welcome back,");
  });
});

describe("getDisplayName", () => {
  it("turns email and handle-like ids into a polished first name", () => {
    expect(getDisplayName("aaron.johnson1031@gmail.com")).toBe("Aaron");
    expect(getDisplayName("aaron_johnson")).toBe("Aaron");
    expect(getDisplayName("aaron-johnson")).toBe("Aaron");
    expect(getDisplayName("AARON.JOHNSON")).toBe("Aaron");
  });

  it("falls back safely for missing, unusable, or too-short ids", () => {
    expect(getDisplayName(null)).toBe("Aaron");
    expect(getDisplayName("1031")).toBe("Aaron");
    expect(getDisplayName("kk01")).toBe("Aaron");
  });
});

describe("createHomeModel", () => {
  it("creates the SSOT home contract with a funded wallet", () => {
    const model = createHomeModel({
      wallet,
      activity,
      banks: [{ id: "bank-1", displayLabel: "Chase Checking" }],
      token: "token",
      userId: "aaron",
      kycStatus: "VERIFIED",
      apiBaseUrl: "http://localhost:3000",
      loading: false,
      signingOut: false,
      now: new Date("2026-06-19T09:00:00"),
    });

    expect(model.greeting.eyebrow).toBe("Good morning,");
    expect(model.greeting.title).toBe("Aaron");
    expect(model.greeting.avatarLabel).toBe("AA");
    expect(model.balance.label).toBe("Total Balance");
    expect(model.balance.fiatValue).toBe("$382.09");
    expect(model.balance.cryptoValue).toBe("145.28 XRP");
    expect(model.balance.subtitle).toBe("145,280,000 drops");
    expect(model.balance.trendLabel).toBe("XRP balance");
    expect(model.quickActions.map((action) => action.label)).toEqual([
      "Add Card",
      "Convert",
      "Withdraw",
      "Scan",
    ]);
    expect(model.recentConversion?.title).toBe("Visa Gift Card");
    expect(model.recentConversion?.statusLabel).toBe("Completed");
    expect(model.recentConversion?.timestampLabel).not.toBe("2026-07-06T11:16:57.189Z");
    expect(model.inProgressConversion?.title).toBe("Amazon Egift Card");
    expect(model.inProgressConversion?.statusLabel).toBe("Processing");
    expect(model.inProgressConversion?.timestampLabel).toBe("ETA 12m");
  });

  it("polishes generic backend-shaped recent conversion copy", () => {
    const model = createHomeModel({
      wallet: {
        id: "empty-wallet",
        xrp: 0,
        xrpDrops: 0,
      },
      activity: [
        {
          id: "activity-cashout",
          conversionId: "conversion-cashout",
          title: "Conversion",
          status: "COMPLETED",
          displayStatus: "Completed",
          displaySubtitle: "Cashout complete",
          isTerminal: true,
          netAmount: { cents: 2301, currency: "USD" },
          updatedAt: "2026-07-06T11:16:57.189Z",
        },
      ],
      banks: [],
      token: "token",
      userId: "kk01",
      kycStatus: "VERIFIED",
      apiBaseUrl: "http://localhost:3000",
      loading: false,
      signingOut: false,
      now: new Date("2026-06-19T18:00:00"),
    });

    expect(model.recentConversion?.title).toBe("Gift Card Conversion");
    expect(model.recentConversion?.subtitle).toBe("Cash-out complete");
    expect(model.recentConversion?.amountLabel).toBe("$23.01");
    expect(model.recentConversion?.timestampLabel).not.toBe("2026-07-06T11:16:57.189Z");
  });

  it("uses mock-safe display values when wallet is unavailable", () => {
    const model = createHomeModel({
      wallet: null,
      activity: [],
      banks: [],
      token: null,
      userId: null,
      kycStatus: null,
      apiBaseUrl: "http://localhost:3000",
      loading: false,
      signingOut: false,
      now: new Date("2026-06-19T09:00:00"),
    });

    expect(model.greeting.title).toBe("Aaron");
    expect(model.balance.fiatValue).toBe("$382.44");
    expect(model.balance.cryptoValue).toBe("14.28 XRP");
    expect(model.balance.subtitle).toBe("Ready for your first conversion");
    expect(model.balance.trendLabel).toBe("Estimated starting balance");
    expect(model.recentConversion).toBeNull();
    expect(model.inProgressConversion).toBeNull();
  });

  it("uses mock-safe display values when wallet exists but is empty", () => {
    const model = createHomeModel({
      wallet: {
        id: "empty-wallet",
        xrp: 0,
        xrpDrops: 0,
      },
      activity: [],
      banks: [],
      token: "token",
      userId: "kk01",
      kycStatus: "VERIFIED",
      apiBaseUrl: "http://localhost:3000",
      loading: false,
      signingOut: false,
      now: new Date("2026-06-19T18:00:00"),
    });

    expect(model.greeting.eyebrow).toBe("Good evening,");
    expect(model.greeting.title).toBe("Aaron");
    expect(model.greeting.avatarLabel).toBe("AA");
    expect(model.balance.fiatValue).toBe("$382.44");
    expect(model.balance.cryptoValue).toBe("14.28 XRP");
    expect(model.balance.subtitle).toBe("Ready for your first conversion");
    expect(model.balance.trendLabel).toBe("Estimated starting balance");
  });

  it("uses polished first name when user id is an email", () => {
    const model = createHomeModel({
      wallet,
      activity: [],
      banks: [],
      token: "token",
      userId: "aaron.johnson1031@gmail.com",
      kycStatus: "VERIFIED",
      apiBaseUrl: "http://localhost:3000",
      loading: false,
      signingOut: false,
      now: new Date("2026-06-19T09:00:00"),
    });

    expect(model.greeting.title).toBe("Aaron");
  });
});
