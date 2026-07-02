export const APP_ROUTES = {
  home: "/(app)",
  addCard: "/(app)/add-card",
  activity: "/(app)",
  adminConversions: "/(app)/admin/conversions",
  adminConversionSearch: "/(app)/admin/conversions/search",
  auth: "/(auth)",
  developerComponentGallery: "/(app)/developer/component-gallery",
} as const;

export type AppRouteKey = keyof typeof APP_ROUTES;
export type AppRoutePath = (typeof APP_ROUTES)[AppRouteKey];

export function getConversionRoute(id: string) {
  return {
    pathname: "/(app)/conversions/[id]",
    params: { id },
  } as const;
}

export function getAdminConversionRoute(id: string) {
  return {
    pathname: "/(app)/admin/conversions/[id]",
    params: { id },
  } as const;
}

export function getAdminConversionEventsRoute(id: string) {
  return {
    pathname: "/(app)/admin/conversions/[id]/events",
    params: { id },
  } as const;
}
