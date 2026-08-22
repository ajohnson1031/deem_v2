import type { IconName } from "@/src/design";

export type AppSection = "primary" | "admin" | "developer" | "auth";

export type NavigationVisibility = "public" | "authenticated" | "admin" | "developer";

export type StaticRoutePath =
  | "/(auth)"
  | "/(auth)/sign-in"
  | "/(app)"
  | "/(app)/create-profile"
  | "/(app)/notifications-priming"
  | "/(app)/activity"
  | "/(app)/cards"
  | "/(app)/profile"
  | "/(app)/wallet"
  | "/(app)/withdraw"
  | "/(app)/confirm-withdrawal"
  | "/(app)/verify-identity"
  | "/(app)/bank/link"
  | "/(app)/add-card"
  | "/(app)/confirm-conversion"
  | "/(app)/admin/conversions"
  | "/(app)/admin/conversions/search"
  | "/(app)/developer/component-gallery";

export type DynamicRouteName =
  | "conversionDetail"
  | "adminConversionDetail"
  | "adminConversionEvents"
  | "bankAccountDetail"
  | "withdrawalDetail";

export type AppRouteKey =
  | "auth"
  | "signIn"
  | "home"
  | "createProfile"
  | "notificationsPriming"
  | "activity"
  | "cards"
  | "profile"
  | "wallet"
  | "withdraw"
  | "confirmWithdrawal"
  | "verifyIdentity"
  | "linkAccount"
  | "addCard"
  | "confirmConversion"
  | "adminConversions"
  | "adminConversionSearch"
  | "developerComponentGallery";

export type AppDestinationKey = "home" | "cards" | "wallet" | "activity" | "profile" | "admin";

export type BottomNavDestinationKey = "home" | "cards" | "wallet" | "activity" | "profile";

export type AppDestination = {
  key: AppDestinationKey;
  label: string;
  shortLabel: string;
  description: string;
  route: StaticRoutePath;
  iconName: IconName;
  section: AppSection;
  visibility: NavigationVisibility;
  adminOnly?: boolean;
};

export type NavigationDestinationGroup = {
  key: AppSection;
  label: string;
  destinations: readonly AppDestination[];
};
