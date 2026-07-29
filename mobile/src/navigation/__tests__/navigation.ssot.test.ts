import { describe, expect, it } from "vitest";

import {
  APP_ROUTES,
  DYNAMIC_ROUTES,
  getAdminConversionEventsRoute,
  getAdminConversionRoute,
  getConversionRoute,
} from "../routes";
import {
  getDestinationByKey,
  getDestinationsBySection,
  getNavigationGroups,
  PRIMARY_APP_DESTINATIONS,
} from "../appDestinations";

describe("SSOT navigation contract", () => {
  it("keeps the primary bottom nav order locked to the mock", () => {
    const primaryDestinations = getDestinationsBySection("primary");

    expect(primaryDestinations.map((destination) => destination.key)).toEqual([
      "home",
      "cards",
      "wallet",
      "activity",
      "profile",
    ]);

    expect(primaryDestinations.map((destination) => destination.label)).toEqual([
      "Home",
      "Cards",
      "Wallet",
      "Activity",
      "Profile",
    ]);

    expect(
      primaryDestinations.every((destination) => destination.visibility === "authenticated"),
    ).toBe(true);
  });

  it("keeps stack-flow destinations out of the primary bottom nav", () => {
    const primaryRoutes = getDestinationsBySection("primary").map(
      (destination) => destination.route,
    );

    expect(primaryRoutes).not.toContain(APP_ROUTES.addCard);
    expect(primaryRoutes).not.toContain(APP_ROUTES.withdraw);
    expect(primaryRoutes).not.toContain(APP_ROUTES.verifyIdentity);
    expect(primaryRoutes).not.toContain(APP_ROUTES.confirmConversion);
    expect(primaryRoutes).not.toContain(APP_ROUTES.adminConversions);
    expect(primaryRoutes).not.toContain(APP_ROUTES.adminConversionSearch);
    expect(primaryRoutes).not.toContain(APP_ROUTES.developerComponentGallery);
  });

  it("keeps Admin Tools secondary and outside the bottom nav", () => {
    const adminDestination = getDestinationByKey("admin");

    expect(adminDestination).toEqual(
      expect.objectContaining({
        key: "admin",
        section: "admin",
        visibility: "admin",
        adminOnly: true,
        route: APP_ROUTES.adminConversionSearch,
      }),
    );

    expect(getDestinationsBySection("primary").map((destination) => destination.key)).not.toContain(
      "admin",
    );

    expect(getDestinationsBySection("admin").map((destination) => destination.key)).toEqual([
      "admin",
    ]);
  });

  it("keeps static and dynamic route paths stable", () => {
    expect(APP_ROUTES).toEqual(
      expect.objectContaining({
        auth: "/(auth)",
        home: "/(app)",
        cards: "/(app)/cards",
        wallet: "/(app)/wallet",
        activity: "/(app)/activity",
        profile: "/(app)/profile",
        addCard: "/(app)/add-card",
        withdraw: "/(app)/withdraw",
        verifyIdentity: "/(app)/verify-identity",
        confirmConversion: "/(app)/confirm-conversion",
        adminConversions: "/(app)/admin/conversions",
        adminConversionSearch: "/(app)/admin/conversions/search",
        developerComponentGallery: "/(app)/developer/component-gallery",
      }),
    );

    expect(DYNAMIC_ROUTES).toEqual(
      expect.objectContaining({
        conversionDetail: "/(app)/conversions/[id]",
        adminConversionDetail: "/(app)/admin/conversions/[id]",
        adminConversionEvents: "/(app)/admin/conversions/[id]/events",
      }),
    );
  });

  it("builds dynamic route objects with the expected id param", () => {
    expect(getConversionRoute("conversion-123")).toEqual({
      pathname: DYNAMIC_ROUTES.conversionDetail,
      params: { id: "conversion-123" },
    });

    expect(getAdminConversionRoute("admin-123")).toEqual({
      pathname: DYNAMIC_ROUTES.adminConversionDetail,
      params: { id: "admin-123" },
    });

    expect(getAdminConversionEventsRoute("admin-123")).toEqual({
      pathname: DYNAMIC_ROUTES.adminConversionEvents,
      params: { id: "admin-123" },
    });
  });

  it("keeps navigation grouping explicit", () => {
    const groups = getNavigationGroups();

    expect(groups.map((group) => group.key)).toEqual(["primary", "admin"]);
    expect(groups[0]?.destinations.map((destination) => destination.key)).toEqual([
      "home",
      "cards",
      "wallet",
      "activity",
      "profile",
    ]);
    expect(groups[1]?.destinations.map((destination) => destination.key)).toEqual(["admin"]);

    expect(PRIMARY_APP_DESTINATIONS.map((destination) => destination.key)).toEqual([
      "home",
      "cards",
      "wallet",
      "activity",
      "profile",
      "admin",
    ]);
  });
});
