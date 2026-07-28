import { describe, expect, it } from "vitest";

import { createActivityModel } from "../activity.model";

const activity = [
  {
    id: "visa",
    title: "Visa Gift Card",
    status: "COMPLETED",
    displayStatus: "Completed",
    isTerminal: true,
    updatedAt: "Today, 9:41 AM",
    xrpAmount: 102.4,
  },
  {
    id: "amazon",
    title: "Amazon eGift Card",
    status: "PROCESSING",
    displayStatus: "Processing",
    isTerminal: false,
    updatedAt: "Today, 9:51 AM",
    xrpAmount: 41.2,
  },
  {
    id: "withdrawal",
    title: "Withdrawal",
    status: "COMPLETED",
    displayStatus: "Completed",
    isTerminal: true,
    updatedAt: "Yesterday, 4:12 PM",
    xrpAmount: -50,
  },
  {
    id: "best-buy",
    title: "Best Buy Gift Card",
    status: "FAILED",
    displayStatus: "Failed",
    failureReason: "Expired card.",
    isTerminal: true,
    updatedAt: "Yesterday, 5:02 PM",
    xrpAmount: 0,
  },
];

describe("createActivityModel", () => {
  it("creates the SSOT activity filter contract", () => {
    const model = createActivityModel({
      activity,
      selectedFilter: "all",
      loading: false,
      refreshing: false,
      error: null,
      now: new Date("2026-07-06T12:00:00"),
    });

    expect(model.title).toBe("Activity");
    expect(model.filters.map((filter) => filter.label)).toEqual([
      "All",
      "Completed",
      "Pending",
      "Failed",
    ]);
    expect(model.filters.map((filter) => filter.count)).toEqual([4, 2, 1, 1]);
    expect(model.activityGroups.map((group) => group.label)).toEqual(["Today", "Yesterday"]);
    expect(model.state.totalCount).toBe(4);
    expect(model.state.visibleCount).toBe(4);
  });

  it("filters failed activity while preserving yesterday grouping", () => {
    const model = createActivityModel({
      activity,
      selectedFilter: "failed",
      loading: false,
      refreshing: false,
      error: null,
      now: new Date("2026-07-06T12:00:00"),
    });

    expect(model.visibleActivity.map((item) => item.id)).toEqual(["best-buy"]);
    expect(model.activityGroups.map((group) => group.label)).toEqual(["Yesterday"]);
    expect(model.filters.find((filter) => filter.key === "failed")?.selected).toBe(true);
  });

  it("groups ISO-dated activity by actual transaction date and renders row time only", () => {
    const model = createActivityModel({
      activity: [
        {
          id: "today-1",
          title: "conversion",
          status: "COMPLETED",
          displaySubtitle: "Cashout complete",
          isTerminal: true,
          updatedAt: "2026-07-06T11:16:57.189Z",
          netAmount: { cents: 2301, currency: "USD" },
        },
        {
          id: "today-2",
          title: "conversion",
          status: "COMPLETED",
          displaySubtitle: "Cashout complete",
          isTerminal: true,
          updatedAt: "2026-07-06T10:06:18.000Z",
          netAmount: { cents: 2301, currency: "USD" },
        },
        {
          id: "july-3",
          title: "conversion",
          status: "COMPLETED",
          displaySubtitle: "Cashout complete",
          isTerminal: true,
          updatedAt: "2026-07-03T15:31:54.000Z",
          netAmount: { cents: 2301, currency: "USD" },
        },
        {
          id: "june-20",
          title: "conversion",
          status: "COMPLETED",
          displaySubtitle: "Cashout complete",
          isTerminal: true,
          updatedAt: "2026-06-20T10:38:45.000Z",
          netAmount: { cents: 2301, currency: "USD" },
        },
      ],
      selectedFilter: "all",
      loading: false,
      refreshing: false,
      error: null,
      now: new Date("2026-07-06T12:00:00"),
    });

    expect(model.activityGroups.map((group) => group.label)).toEqual([
      "Today",
      "July 3, 2026",
      "June 20, 2026",
    ]);
    expect(model.activityGroups.map((group) => group.items.length)).toEqual([2, 1, 1]);
    expect(model.visibleActivity.every((item) => item.title === "Conversion")).toBe(true);
    expect(model.visibleActivity.map((item) => item.displaySubtitle)).toEqual([
      "Cash-out complete",
      "Cash-out complete",
      "Cash-out complete",
      "Cash-out complete",
    ]);
    expect(model.visibleActivity.every((item) => !String(item.updatedAt).includes("2026"))).toBe(
      true,
    );
    expect(model.visibleActivity.every((item) => !String(item.updatedAt).includes("/"))).toBe(true);
  });

  it("normalizes backend-shaped statuses and subtitles, and simplifies every row to a plain Conversion title", () => {
    const model = createActivityModel({
      activity: [
        {
          id: "generic-complete",
          title: "conversion",
          status: "COMPLETED",
          displaySubtitle: "Cashout complete",
          isTerminal: true,
          updatedAt: "2026-07-06T11:16:57.189Z",
          netAmount: { cents: 2301, currency: "USD" },
        },
        {
          id: "generic-pending",
          type: "cashout",
          status: "PROCESSING",
          isTerminal: false,
          updatedAt: "2026-07-06T11:20:57.189Z",
          xrpAmount: 41.2,
        },
        {
          id: "generic-failed",
          title: "conversion",
          status: "ERROR",
          failureReason: "Provider declined the card.",
          isTerminal: true,
          updatedAt: "Yesterday, 5:02 PM",
          xrpAmount: 0,
        },
      ],
      selectedFilter: "all",
      loading: false,
      refreshing: false,
      error: null,
      now: new Date("2026-07-06T12:00:00"),
    });

    expect(model.visibleActivity.every((item) => item.title === "Conversion")).toBe(true);
    expect(model.visibleActivity.map((item) => item.displayStatus)).toEqual([
      "Completed",
      "Processing",
      "Failed",
    ]);
    expect(model.visibleActivity.map((item) => item.displaySubtitle)).toEqual([
      "Cash-out complete",
      "Conversion in progress",
      "Provider declined the card.",
    ]);
    expect(model.filters.map((filter) => filter.count)).toEqual([3, 1, 1, 1]);
  });

  it("distinguishes a truly empty history from a filter matching nothing", () => {
    const trulyEmpty = createActivityModel({
      activity: [],
      selectedFilter: "all",
      loading: false,
      refreshing: false,
      error: null,
    });

    expect(trulyEmpty.empty.title).toBe("No activity yet");
    expect(trulyEmpty.state.totalCount).toBe(0);

    const filteredToNothing = createActivityModel({
      activity: activity.filter((item) => item.id !== "best-buy"),
      selectedFilter: "failed",
      loading: false,
      refreshing: false,
      error: null,
      now: new Date("2026-07-06T12:00:00"),
    });

    expect(filteredToNothing.empty.title).toBe("Nothing here");
    expect(filteredToNothing.state.totalCount).toBe(3);
    expect(filteredToNothing.state.visibleCount).toBe(0);
  });

  it("titles withdrawal rows distinctly from conversion rows", () => {
    const model = createActivityModel({
      activity: [
        { id: "conv-1", kind: "conversion", status: "COMPLETED", isTerminal: true },
        { id: "wd-1", kind: "withdrawal", status: "COMPLETED", isTerminal: true },
      ],
      selectedFilter: "all",
      loading: false,
      refreshing: false,
      error: null,
    });

    expect(model.visibleActivity.find((item) => item.id === "conv-1")?.title).toBe("Conversion");
    expect(model.visibleActivity.find((item) => item.id === "wd-1")?.title).toBe("Withdrawal");
  });
});
