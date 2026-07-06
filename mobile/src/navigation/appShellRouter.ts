import { PRIMARY_APP_DESTINATIONS } from "./appDestinations";
import { resolveActiveBottomNavKey } from "./appShell";
import type { AppDestination, BottomNavDestinationKey } from "./navigation.types";

export type AppShellRouteState = {
  pathname: string;
  activeKey: BottomNavDestinationKey;
  activeDestination: AppDestination;
  title: string;
  subtitle: string;
  destinations: readonly AppDestination[];
  showHeader: boolean;
};

export function getAppShellRouteState(
  pathname: string,
  destinations: readonly AppDestination[] = PRIMARY_APP_DESTINATIONS,
): AppShellRouteState {
  const normalizedPathname = pathname.trim() || "/";
  const activeKey = resolveActiveBottomNavKey(normalizedPathname);
  const fallbackDestination = destinations[0];

  if (!fallbackDestination) {
    throw new Error("App shell requires at least one destination.");
  }

  const activeDestination =
    destinations.find((destination) => destination.key === activeKey) ?? fallbackDestination;

  return {
    pathname: normalizedPathname,
    activeKey,
    activeDestination,
    title: activeDestination.label,
    subtitle: activeDestination.description,
    destinations,
    showHeader: false,
  };
}

export function getAppShellDestinationRoute(destination: AppDestination) {
  return destination.route;
}

export function isActiveAppShellDestination(pathname: string, destination: AppDestination) {
  return resolveActiveBottomNavKey(pathname) === destination.key;
}
