import type { Href } from "expo-router";
import { usePathname, useRouter } from "expo-router";
import { useCallback, useMemo } from "react";

import { PRIMARY_APP_DESTINATIONS } from "../../appDestinations";
import { getAppShellDestinationRoute, getAppShellRouteState } from "../../appShellRouter";
import type { AppDestination } from "../../navigation.types";
import { AppShell } from "../AppShell";
import type { AppShellRouterProps } from "./AppShellRouter.types";

export function AppShellRouter({
  children,
  destinations = PRIMARY_APP_DESTINATIONS,
  title,
  subtitle,
  headerAccessory,
  footer,
  onSelectDestination,
  style,
  contentStyle,
}: AppShellRouterProps) {
  const pathname = usePathname();
  const router = useRouter();

  const routeState = useMemo(
    () => getAppShellRouteState(pathname, destinations),
    [destinations, pathname],
  );

  const handleSelectDestination = useCallback(
    (destination: AppDestination) => {
      onSelectDestination?.(destination);

      router.push(getAppShellDestinationRoute(destination) as Href);
    },
    [onSelectDestination, router],
  );

  return (
    <AppShell
      title={title ?? routeState.title}
      subtitle={subtitle ?? routeState.subtitle}
      showHeader={routeState.showHeader}
      destinations={routeState.destinations}
      activeKey={routeState.activeKey}
      headerAccessory={headerAccessory}
      footer={footer}
      onSelectDestination={handleSelectDestination}
      style={style}
      contentStyle={contentStyle}
    >
      {children}
    </AppShell>
  );
}
