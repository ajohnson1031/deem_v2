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
    updatedAt: "Today, 9:41 AM",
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

  it("falls back safely for missing or unusable user ids", () => {
    expect(getDisplayName(null)).toBe("Aaron");
    expect(getDisplayName("1031")).toBe("Aaron");
  });
});

describe("createHomeModel", () => {
  it("creates the SSOT home contract", () => {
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
    expect(model.balance.label).toBe("Total Balance");
    expect(model.balance.cryptoValue).toBe("145.28 XRP");
    expect(model.quickActions.map((action) => action.label)).toEqual([
      "Add Card",
      "Convert",
      "Withdraw",
      "Scan",
    ]);
    expect(model.recentConversion?.title).toBe("Visa Gift Card");
    expect(model.recentConversion?.statusLabel).toBe("Completed");
    expect(model.inProgressConversion?.title).toBe("Amazon eGift Card");
    expect(model.inProgressConversion?.statusLabel).toBe("Processing");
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

  it("uses afternoon greeting when local time is after noon", () => {
    const model = createHomeModel({
      wallet,
      activity: [],
      banks: [],
      token: "token",
      userId: "aaron",
      kycStatus: "VERIFIED",
      apiBaseUrl: "http://localhost:3000",
      loading: false,
      signingOut: false,
      now: new Date("2026-06-19T14:00:00"),
    });

    expect(model.greeting.eyebrow).toBe("Good afternoon,");
  });

  it("falls back to mock display values when wallet is unavailable", () => {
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
    expect(model.recentConversion).toBeNull();
    expect(model.inProgressConversion).toBeNull();
  });
});
