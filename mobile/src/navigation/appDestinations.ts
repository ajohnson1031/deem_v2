import { APP_ROUTES } from "./routes";

export type AppDestination = {
  key: string;
  label: string;
  description: string;
  route: string;
  iconName: string;
  adminOnly?: boolean;
};

export const PRIMARY_APP_DESTINATIONS: AppDestination[] = [
  {
    key: "home",
    label: "Home",
    description: "Wallet balance, recent activity, and quick actions.",
    route: APP_ROUTES.home,
    iconName: "home",
  },
  {
    key: "addCard",
    label: "Add Card",
    description: "Start a new gift card conversion.",
    route: APP_ROUTES.addCard,
    iconName: "card",
  },
  {
    key: "admin",
    label: "Admin tools",
    description: "Search and inspect conversions, event logs, and reconciliation details.",
    route: APP_ROUTES.adminConversionSearch,
    iconName: "shield",
    adminOnly: true,
  },
];

export function getDestinationByKey(key: string) {
  return PRIMARY_APP_DESTINATIONS.find((destination) => destination.key === key) ?? null;
}
