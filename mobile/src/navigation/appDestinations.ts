import type {
  AppDestination,
  AppDestinationKey,
  AppSection,
  NavigationDestinationGroup,
  NavigationVisibility,
} from "./navigation.types";
import { APP_ROUTES } from "./routes";

export const PRIMARY_APP_DESTINATIONS = [
  {
    key: "home",
    label: "Home",
    shortLabel: "Home",
    description: "Wallet balance, recent activity, and quick actions.",
    route: APP_ROUTES.home,
    iconName: "home",
    section: "primary",
    visibility: "authenticated",
  },
  {
    key: "cards",
    label: "Cards",
    shortLabel: "Cards",
    description: "Manage gift cards before converting eligible balances into XRP.",
    route: APP_ROUTES.cards,
    iconName: "card",
    section: "primary",
    visibility: "authenticated",
  },
  {
    key: "wallet",
    label: "Wallet",
    shortLabel: "Wallet",
    description: "Review your XRP balance and custodial wallet status.",
    route: APP_ROUTES.wallet,
    iconName: "wallet",
    section: "primary",
    visibility: "authenticated",
  },
  {
    key: "activity",
    label: "Activity",
    shortLabel: "Activity",
    description: "Track conversions, payouts, and required actions.",
    route: APP_ROUTES.activity,
    iconName: "activity",
    section: "primary",
    visibility: "authenticated",
  },
  {
    key: "profile",
    label: "Profile",
    shortLabel: "Profile",
    description: "Review account, verification, and settings.",
    route: APP_ROUTES.profile,
    iconName: "profile",
    section: "primary",
    visibility: "authenticated",
  },
  {
    key: "admin",
    label: "Admin tools",
    shortLabel: "Admin",
    description: "Search and inspect conversions, event logs, and reconciliation details.",
    route: APP_ROUTES.adminConversionSearch,
    iconName: "security",
    section: "admin",
    visibility: "admin",
    adminOnly: true,
  },
] as const satisfies readonly AppDestination[];

export const APP_DESTINATION_KEYS = PRIMARY_APP_DESTINATIONS.map((destination) => destination.key);

export function getDestinationByKey(key: string) {
  return PRIMARY_APP_DESTINATIONS.find((destination) => destination.key === key) ?? null;
}

export function getDestinationsBySection(section: AppSection) {
  return PRIMARY_APP_DESTINATIONS.filter((destination) => destination.section === section);
}

export function getDestinationsByVisibility(visibility: NavigationVisibility) {
  return PRIMARY_APP_DESTINATIONS.filter((destination) => destination.visibility === visibility);
}

export function getNavigationGroups(): NavigationDestinationGroup[] {
  return [
    {
      key: "primary",
      label: "Primary",
      destinations: getDestinationsBySection("primary"),
    },
    {
      key: "admin",
      label: "Admin",
      destinations: getDestinationsBySection("admin"),
    },
  ];
}

export function isAppDestinationKey(key: string): key is AppDestinationKey {
  return APP_DESTINATION_KEYS.includes(key as AppDestinationKey);
}
