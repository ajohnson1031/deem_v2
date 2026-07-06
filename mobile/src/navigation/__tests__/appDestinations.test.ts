import { describe, expect, it } from "vitest";

import { getDestinationByKey, PRIMARY_APP_DESTINATIONS } from "../appDestinations";
import { APP_ROUTES } from "../routes";

describe("app destinations", () => {
  it("defines primary destinations for the future navigation shell", () => {
    expect(PRIMARY_APP_DESTINATIONS.map((destination) => destination.key)).toEqual([
      "home",
      "cards",
      "addCard",
      "activity",
      "wallet",
      "admin",
    ]);
  });

  it("defines cards as a primary authenticated destination", () => {
    expect(getDestinationByKey("cards")).toEqual(
      expect.objectContaining({
        key: "cards",
        label: "Cards",
        shortLabel: "Cards",
        route: APP_ROUTES.cards,
        iconName: "card",
        section: "primary",
        visibility: "authenticated",
      }),
    );
  });

  it("defines activity as a primary authenticated destination", () => {
    expect(getDestinationByKey("activity")).toEqual(
      expect.objectContaining({
        key: "activity",
        label: "Activity",
        shortLabel: "Activity",
        route: APP_ROUTES.activity,
        iconName: "activity",
        section: "primary",
        visibility: "authenticated",
      }),
    );
  });

  it("defines wallet as a primary authenticated destination", () => {
    expect(getDestinationByKey("wallet")).toEqual(
      expect.objectContaining({
        key: "wallet",
        label: "Wallet",
        shortLabel: "Wallet",
        route: APP_ROUTES.wallet,
        iconName: "wallet",
        section: "primary",
        visibility: "authenticated",
      }),
    );
  });

  it("marks admin destination as admin-only", () => {
    expect(getDestinationByKey("admin")).toEqual(
      expect.objectContaining({
        label: "Admin tools",
        route: APP_ROUTES.adminConversionSearch,
        adminOnly: true,
      }),
    );
  });

  it("returns null for unknown destinations", () => {
    expect(getDestinationByKey("missing")).toBeNull();
  });
});
