import { describe, expect, it } from "vitest";

import { getDestinationByKey, PRIMARY_APP_DESTINATIONS } from "../appDestinations";
import { APP_ROUTES } from "../routes";

describe("app destinations", () => {
  it("defines primary destinations for the future navigation shell", () => {
    expect(PRIMARY_APP_DESTINATIONS.map((destination) => destination.key)).toEqual([
      "home",
      "addCard",
      "admin",
    ]);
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
