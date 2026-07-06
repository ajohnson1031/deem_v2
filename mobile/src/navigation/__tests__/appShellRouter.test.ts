import { describe, expect, it } from "vitest";

import { getDestinationByKey, PRIMARY_APP_DESTINATIONS } from "../appDestinations";
import {
  getAppShellDestinationRoute,
  getAppShellRouteState,
  isActiveAppShellDestination,
} from "../appShellRouter";
import { APP_ROUTES } from "../routes";

describe("app shell router helpers", () => {
  it("creates shell route state for home paths", () => {
    const state = getAppShellRouteState("/", PRIMARY_APP_DESTINATIONS);

    expect(state.activeKey).toBe("home");
    expect(state.activeDestination.key).toBe("home");
    expect(state.title).toBe("Home");
    expect(state.subtitle).toBe("Wallet balance, recent activity, and quick actions.");
  });

  it("creates shell route state for add card paths under cards", () => {
    const state = getAppShellRouteState("/(app)/add-card", PRIMARY_APP_DESTINATIONS);

    expect(state.activeKey).toBe("cards");
    expect(state.activeDestination.key).toBe("cards");
    expect(state.title).toBe("Cards");
  });

  it("creates shell route state for profile paths", () => {
    const state = getAppShellRouteState("/(app)/profile", PRIMARY_APP_DESTINATIONS);

    expect(state.activeKey).toBe("profile");
    expect(state.activeDestination.key).toBe("profile");
    expect(state.title).toBe("Profile");
  });

  it("creates shell route state for admin paths under home because admin is hidden access", () => {
    const state = getAppShellRouteState(
      "/(app)/admin/conversions/search",
      PRIMARY_APP_DESTINATIONS,
    );

    expect(state.activeKey).toBe("home");
    expect(state.activeDestination.key).toBe("home");
    expect(state.title).toBe("Home");
  });

  it("normalizes empty pathnames to home", () => {
    const state = getAppShellRouteState("", PRIMARY_APP_DESTINATIONS);

    expect(state.pathname).toBe("/");
    expect(state.activeKey).toBe("home");
  });

  it("returns destination routes for router navigation", () => {
    const profileDestination = getDestinationByKey("profile");
    const adminDestination = getDestinationByKey("admin");

    expect(profileDestination).toBeTruthy();
    expect(adminDestination).toBeTruthy();
    expect(getAppShellDestinationRoute(profileDestination!)).toBe(APP_ROUTES.profile);
    expect(getAppShellDestinationRoute(adminDestination!)).toBe(APP_ROUTES.adminConversionSearch);
  });

  it("checks whether a destination is active for a pathname", () => {
    const cardsDestination = getDestinationByKey("cards");
    const profileDestination = getDestinationByKey("profile");
    const adminDestination = getDestinationByKey("admin");

    expect(cardsDestination).toBeTruthy();
    expect(profileDestination).toBeTruthy();
    expect(adminDestination).toBeTruthy();

    expect(isActiveAppShellDestination("/(app)/add-card", cardsDestination!)).toBe(true);
    expect(isActiveAppShellDestination("/(app)/profile", profileDestination!)).toBe(true);
    expect(isActiveAppShellDestination("/(app)/profile", adminDestination!)).toBe(false);
  });

  it("throws when no destinations are available", () => {
    expect(() => getAppShellRouteState("/", [])).toThrow(
      "App shell requires at least one destination.",
    );
  });
});
