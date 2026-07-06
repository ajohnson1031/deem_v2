import { getBottomNavAccessibilityLabel, getBottomNavDestinations } from "./bottomNav";
import type { AppDestination, BottomNavDestinationKey } from "./navigation.types";

export type AppShellTab = {
  key: BottomNavDestinationKey;
  destination: AppDestination;
  selected: boolean;
  accessibilityLabel: string;
  testID: string;
};

const BOTTOM_NAV_PATH_PATTERNS: Record<BottomNavDestinationKey, readonly string[]> = {
  home: ["/", "/(app)"],
  activity: ["/activity", "/(app)/activity"],
  addCard: ["/add-card", "/(app)/add-card"],
  wallet: ["/wallet", "/(app)/wallet"],
};

export function resolveActiveBottomNavKey(pathname: string): BottomNavDestinationKey {
  const normalizedPathname = pathname.trim() || "/";

  if (BOTTOM_NAV_PATH_PATTERNS.activity.some((pattern) => normalizedPathname.startsWith(pattern))) {
    return "activity";
  }

  if (BOTTOM_NAV_PATH_PATTERNS.addCard.some((pattern) => normalizedPathname.startsWith(pattern))) {
    return "addCard";
  }

  if (BOTTOM_NAV_PATH_PATTERNS.wallet.some((pattern) => normalizedPathname.startsWith(pattern))) {
    return "wallet";
  }

  return "home";
}

export function getAppShellTabs(
  destinations: readonly AppDestination[],
  activeKey: BottomNavDestinationKey,
): AppShellTab[] {
  return getBottomNavDestinations(destinations).map((destination) => {
    const key = destination.key as BottomNavDestinationKey;

    return {
      key,
      destination,
      selected: key === activeKey,
      accessibilityLabel: getBottomNavAccessibilityLabel(destination),
      testID: `app-tab-${key}`,
    };
  });
}

export function getAppShellTitle(
  destinations: readonly AppDestination[],
  activeKey: BottomNavDestinationKey,
) {
  return destinations.find((destination) => destination.key === activeKey)?.label ?? "Deem";
}
