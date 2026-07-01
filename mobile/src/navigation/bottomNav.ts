import type { AppDestination } from "./appDestinations";

export const BOTTOM_NAV_DESTINATION_KEYS = ["home", "addCard", "admin"] as const;

export type BottomNavDestinationKey = (typeof BOTTOM_NAV_DESTINATION_KEYS)[number];

export function isBottomNavDestinationKey(key: string): key is BottomNavDestinationKey {
  return BOTTOM_NAV_DESTINATION_KEYS.includes(key as BottomNavDestinationKey);
}

export function getBottomNavDestinations(destinations: AppDestination[]) {
  return destinations.filter((destination) => isBottomNavDestinationKey(destination.key));
}

export function bottomNavIconFor(iconName: string) {
  if (iconName === "home") return "⌂";
  if (iconName === "card") return "▣";
  if (iconName === "shield") return "◇";
  if (iconName === "activity") return "↻";
  if (iconName === "wallet") return "◎";

  return "•";
}
