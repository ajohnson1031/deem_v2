import { describe, expect, it } from "vitest";

import {
  APP_ROUTES,
  getAdminConversionEventsRoute,
  getAdminConversionRoute,
  getConversionRoute,
} from "../routes";

describe("app routes", () => {
  it("contains core app routes", () => {
    expect(APP_ROUTES.home).toBe("/(app)");
    expect(APP_ROUTES.addCard).toBe("/(app)/add-card");
    expect(APP_ROUTES.adminConversionSearch).toBe("/(app)/admin/conversions/search");
    expect(APP_ROUTES.auth).toBe("/(auth)");
  });

  it("builds conversion detail routes", () => {
    expect(getConversionRoute("conv_123")).toEqual({
      pathname: "/(app)/conversions/[id]",
      params: { id: "conv_123" },
    });
  });

  it("builds admin conversion routes", () => {
    expect(getAdminConversionRoute("conv_123")).toEqual({
      pathname: "/(app)/admin/conversions/[id]",
      params: { id: "conv_123" },
    });

    expect(getAdminConversionEventsRoute("conv_123")).toEqual({
      pathname: "/(app)/admin/conversions/[id]/events",
      params: { id: "conv_123" },
    });
  });
});
