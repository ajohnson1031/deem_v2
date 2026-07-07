import { describe, expect, it } from "vitest";

import {
  APP_SHELL_VISUAL,
  getAppShellBottomSafeAreaStyle,
  getAppShellContentStyle,
  getAppShellScreenStyle,
  getBottomNavContainerStyle,
} from "../appShellVisual";
import { BOTTOM_NAV_DESTINATION_KEYS } from "../bottomNav";

describe("9B6 app shell visual contract", () => {
  it("preserves exactly five bottom tabs", () => {
    expect(BOTTOM_NAV_DESTINATION_KEYS).toEqual(["home", "cards", "wallet", "activity", "profile"]);
    expect(APP_SHELL_VISUAL.tabLabels).toEqual(["Home", "Cards", "Wallet", "Activity", "Profile"]);
    expect(APP_SHELL_VISUAL.bottomNav.tabCount).toBe(5);
  });

  it("keeps non-tab flows out of the bottom navigation", () => {
    expect(BOTTOM_NAV_DESTINATION_KEYS).not.toContain("add-card");
    expect(BOTTOM_NAV_DESTINATION_KEYS).not.toContain("withdraw");
    expect(BOTTOM_NAV_DESTINATION_KEYS).not.toContain("admin");
  });

  it("uses the 9B6 screen rhythm tokens", () => {
    expect(getAppShellScreenStyle()).toMatchObject({
      flex: 1,
      backgroundColor: "#FFFFFF",
      paddingHorizontal: 20,
      paddingTop: 18,
    });
    expect(getAppShellContentStyle()).toEqual({ gap: 20 });
  });

  it("keeps the bottom safe-area background neutral white", () => {
    expect(APP_SHELL_VISUAL.screen.bottomSafeAreaBackgroundColor).toBe("#FFFFFF");
    expect(getAppShellBottomSafeAreaStyle()).toEqual({ backgroundColor: "#FFFFFF" });
  });

  it("uses the 9B6 bottom nav rhythm tokens", () => {
    expect(getBottomNavContainerStyle()).toEqual({
      minHeight: 76,
      borderRadius: 28,
      paddingHorizontal: 14,
      paddingVertical: 10,
    });
  });
});
