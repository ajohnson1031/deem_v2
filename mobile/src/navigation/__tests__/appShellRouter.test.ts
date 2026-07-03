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

  it("creates shell route state for add card paths", () => {
    const state = getAppShellRouteState("/(app)/add-card", PRIMARY_APP_DESTINATIONS);

    expect(state.activeKey).toBe("addCard");
    expect(state.activeDestination.key).toBe("addCard");
    expect(state.title).toBe("Add Card");
  });

  it("creates shell route state for admin paths", () => {
    const state = getAppShellRouteState(
      "/(app)/admin/conversions/search",
      PRIMARY_APP_DESTINATIONS,
    );

    expect(state.activeKey).toBe("admin");
    expect(state.activeDestination.key).toBe("admin");
    expect(state.title).toBe("Admin tools");
  });

  it("normalizes empty pathnames to home", () => {
    const state = getAppShellRouteState("", PRIMARY_APP_DESTINATIONS);

    expect(state.pathname).toBe("/");
    expect(state.activeKey).toBe("home");
  });

  it("returns destination routes for router navigation", () => {
    const adminDestination = getDestinationByKey("admin");

    expect(adminDestination).toBeTruthy();
    expect(getAppShellDestinationRoute(adminDestination!)).toBe(APP_ROUTES.adminConversionSearch);
  });

  it("checks whether a destination is active for a pathname", () => {
    const addCardDestination = getDestinationByKey("addCard");
    const adminDestination = getDestinationByKey("admin");

    expect(addCardDestination).toBeTruthy();
    expect(adminDestination).toBeTruthy();

    expect(isActiveAppShellDestination("/(app)/add-card", addCardDestination!)).toBe(true);
    expect(isActiveAppShellDestination("/(app)/add-card", adminDestination!)).toBe(false);
  });

  it("throws when no destinations are available", () => {
    expect(() => getAppShellRouteState("/", [])).toThrow(
      "App shell requires at least one destination.",
    );
  });
});
