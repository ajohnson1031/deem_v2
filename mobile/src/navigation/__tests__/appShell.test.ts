import { describe, expect, it } from "vitest";

import { PRIMARY_APP_DESTINATIONS } from "../appDestinations";
import { getAppShellTabs, getAppShellTitle, resolveActiveBottomNavKey } from "../appShell";

describe("app shell navigation", () => {
  it("resolves home as the default active bottom nav key", () => {
    expect(resolveActiveBottomNavKey("/")).toBe("home");
    expect(resolveActiveBottomNavKey("/(app)")).toBe("home");
    expect(resolveActiveBottomNavKey("")).toBe("home");
  });

  it("resolves cards routes", () => {
    expect(resolveActiveBottomNavKey("/cards")).toBe("cards");
    expect(resolveActiveBottomNavKey("/(app)/cards")).toBe("cards");
  });

  it("resolves add card routes", () => {
    expect(resolveActiveBottomNavKey("/add-card")).toBe("addCard");
    expect(resolveActiveBottomNavKey("/(app)/add-card")).toBe("addCard");
  });

  it("resolves activity routes", () => {
    expect(resolveActiveBottomNavKey("/activity")).toBe("activity");
    expect(resolveActiveBottomNavKey("/(app)/activity")).toBe("activity");
  });

  it("resolves wallet routes", () => {
    expect(resolveActiveBottomNavKey("/wallet")).toBe("wallet");
    expect(resolveActiveBottomNavKey("/(app)/wallet")).toBe("wallet");
  });

  it("falls back to home for admin routes because admin is not a bottom nav tab", () => {
    expect(resolveActiveBottomNavKey("/admin/conversions")).toBe("home");
    expect(resolveActiveBottomNavKey("/admin/conversions/search")).toBe("home");
    expect(resolveActiveBottomNavKey("/(app)/admin/conversions")).toBe("home");
    expect(resolveActiveBottomNavKey("/(app)/admin/conversions/search")).toBe("home");
  });

  it("creates shell tabs from bottom nav destinations", () => {
    const tabs = getAppShellTabs(PRIMARY_APP_DESTINATIONS, "addCard");

    expect(tabs.map((tab) => tab.key)).toEqual(["home", "cards", "addCard", "activity", "wallet"]);
    expect(tabs.find((tab) => tab.key === "addCard")).toEqual(
      expect.objectContaining({
        selected: true,
        accessibilityLabel: "Add Card tab",
        testID: "app-tab-addCard",
      }),
    );
  });

  it("resolves shell title from active destination", () => {
    expect(getAppShellTitle(PRIMARY_APP_DESTINATIONS, "home")).toBe("Home");
    expect(getAppShellTitle(PRIMARY_APP_DESTINATIONS, "cards")).toBe("Cards");
    expect(getAppShellTitle(PRIMARY_APP_DESTINATIONS, "activity")).toBe("Activity");
    expect(getAppShellTitle(PRIMARY_APP_DESTINATIONS, "wallet")).toBe("Wallet");
  });
});
