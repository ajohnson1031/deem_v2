import type { AppRouteKey, DynamicRouteName, StaticRoutePath } from "./navigation.types";

export const APP_ROUTES = {
  auth: "/(auth)",
  signIn: "/(auth)/sign-in",
  home: "/(app)",
  createProfile: "/(app)/create-profile",
  notificationsPriming: "/(app)/notifications-priming",
  activity: "/(app)/activity",
  cards: "/(app)/cards",
  profile: "/(app)/profile",
  wallet: "/(app)/wallet",
  withdraw: "/(app)/withdraw",
  confirmWithdrawal: "/(app)/confirm-withdrawal",
  verifyIdentity: "/(app)/verify-identity",
  linkAccount: "/(app)/bank/link",
  addCard: "/(app)/add-card",
  confirmConversion: "/(app)/confirm-conversion",
  adminConversions: "/(app)/admin/conversions",
  adminConversionSearch: "/(app)/admin/conversions/search",
  developerComponentGallery: "/(app)/developer/component-gallery",
} as const satisfies Record<AppRouteKey, StaticRoutePath>;

export type AppRoutePath = (typeof APP_ROUTES)[AppRouteKey];

export const DYNAMIC_ROUTES = {
  conversionDetail: "/(app)/conversions/[id]",
  adminConversionDetail: "/(app)/admin/conversions/[id]",
  adminConversionEvents: "/(app)/admin/conversions/[id]/events",
  bankAccountDetail: "/(app)/bank/[id]",
  withdrawalDetail: "/(app)/withdrawals/[id]",
} as const satisfies Record<DynamicRouteName, string>;

export function getConversionRoute(id: string) {
  return {
    pathname: DYNAMIC_ROUTES.conversionDetail,
    params: { id },
  } as const;
}

export function getWithdrawalRoute(id: string) {
  return {
    pathname: DYNAMIC_ROUTES.withdrawalDetail,
    params: { id },
  } as const;
}

export function getBankAccountRoute(id: string) {
  return {
    pathname: DYNAMIC_ROUTES.bankAccountDetail,
    params: { id },
  } as const;
}

export function getAdminConversionRoute(id: string) {
  return {
    pathname: DYNAMIC_ROUTES.adminConversionDetail,
    params: { id },
  } as const;
}

export function getAdminConversionEventsRoute(id: string) {
  return {
    pathname: DYNAMIC_ROUTES.adminConversionEvents,
    params: { id },
  } as const;
}
