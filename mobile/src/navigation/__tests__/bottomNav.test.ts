import { describe, expect, it } from "vitest";

import { PRIMARY_APP_DESTINATIONS } from "../appDestinations";
import {
  bottomNavIconFor,
  BOTTOM_NAV_DESTINATION_KEYS,
  getBottomNavDestinations,
  isBottomNavDestinationKey,
} from "../bottomNav";

describe("bottom nav", () => {
  it("defines the first shell destination keys", () => {
    expect(BOTTOM_NAV_DESTINATION_KEYS).toEqual(["home", "activity", "addCard", "admin"]);
  });

  it("guards bottom nav destination keys", () => {
    expect(isBottomNavDestinationKey("home")).toBe(true);
    expect(isBottomNavDestinationKey("activity")).toBe(true);
    expect(isBottomNavDestinationKey("missing")).toBe(false);
  });

  it("filters app destinations down to bottom nav destinations", () => {
    expect(getBottomNavDestinations(PRIMARY_APP_DESTINATIONS).map((item) => item.key)).toEqual([
      "home",
      "activity",
      "addCard",
      "admin",
    ]);
  });

  it("maps known icon names to stable glyphs", () => {
    expect(bottomNavIconFor("home")).toBe("⌂");
    expect(bottomNavIconFor("activity")).toBe("↻");
    expect(bottomNavIconFor("card")).toBe("▣");
    expect(bottomNavIconFor("shield")).toBe("◇");
    expect(bottomNavIconFor("unknown")).toBe("•");
  });
});
