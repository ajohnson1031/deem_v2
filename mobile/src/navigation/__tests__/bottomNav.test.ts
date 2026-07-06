import { describe, expect, it } from "vitest";

import { PRIMARY_APP_DESTINATIONS } from "../appDestinations";
import {
  bottomNavIconFor,
  BOTTOM_NAV_DESTINATION_KEYS,
  getBottomNavDestinations,
  isBottomNavDestinationKey,
} from "../bottomNav";

describe("bottom nav", () => {
  it("matches the approved primary navigation order", () => {
    expect(BOTTOM_NAV_DESTINATION_KEYS).toEqual(["home", "cards", "wallet", "activity", "profile"]);
  });

  it("guards bottom nav destination keys", () => {
    expect(isBottomNavDestinationKey("home")).toBe(true);
    expect(isBottomNavDestinationKey("cards")).toBe(true);
    expect(isBottomNavDestinationKey("wallet")).toBe(true);
    expect(isBottomNavDestinationKey("activity")).toBe(true);
    expect(isBottomNavDestinationKey("profile")).toBe(true);
    expect(isBottomNavDestinationKey("addCard")).toBe(false);
    expect(isBottomNavDestinationKey("admin")).toBe(false);
    expect(isBottomNavDestinationKey("missing")).toBe(false);
  });

  it("filters app destinations down to bottom nav destinations", () => {
    expect(getBottomNavDestinations(PRIMARY_APP_DESTINATIONS).map((item) => item.key)).toEqual([
      "home",
      "cards",
      "wallet",
      "activity",
      "profile",
    ]);
  });

  it("maps known icon names to stable glyphs", () => {
    expect(bottomNavIconFor("home")).toBe("⌂");
    expect(bottomNavIconFor("card")).toBe("▣");
    expect(bottomNavIconFor("wallet")).toBe("◎");
    expect(bottomNavIconFor("activity")).toBe("↻");
    expect(bottomNavIconFor("profile")).toBe("○");
    expect(bottomNavIconFor("shield")).toBe("◇");
    expect(bottomNavIconFor("unknown")).toBe("•");
  });
});
