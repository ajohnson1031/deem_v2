import type { AppDestination, BottomNavDestinationKey } from "./navigation.types";

export const BOTTOM_NAV_DESTINATION_KEYS = [
  "home",
  "cards",
  "wallet",
  "activity",
  "profile",
] as const satisfies readonly BottomNavDestinationKey[];

export function isBottomNavDestinationKey(key: string): key is BottomNavDestinationKey {
  return BOTTOM_NAV_DESTINATION_KEYS.includes(key as BottomNavDestinationKey);
}

export function getBottomNavDestinations(destinations: readonly AppDestination[]) {
  return destinations.filter((destination) => isBottomNavDestinationKey(destination.key));
}

export function getBottomNavAccessibilityLabel(destination: AppDestination) {
  return `${destination.label} tab`;
}

export function bottomNavIconFor(iconName: string) {
  if (iconName === "home") return "⌂";
  if (iconName === "card") return "▣";
  if (iconName === "shield" || iconName === "security") return "◇";
  if (iconName === "activity" || iconName === "clock") return "◷";
  if (iconName === "wallet") return "◎";
  if (iconName === "profile") return "○";

  return "•";
}
