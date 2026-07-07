import { visualTokens } from "@/src/design/tokens/visual";

export const APP_SHELL_VISUAL = {
  screen: {
    backgroundColor: visualTokens.screen.background,
    bottomSafeAreaBackgroundColor: visualTokens.screen.background,
    paddingHorizontal: visualTokens.screen.paddingHorizontal,
    paddingTop: visualTokens.screen.paddingTop,
    sectionGap: visualTokens.screen.sectionGap,
  },
  bottomNav: {
    height: visualTokens.bottomNav.height,
    borderRadius: visualTokens.bottomNav.radius,
    paddingHorizontal: visualTokens.bottomNav.paddingHorizontal,
    paddingVertical: visualTokens.bottomNav.paddingVertical,
    tabCount: 5,
  },
  tabLabels: ["Home", "Cards", "Wallet", "Activity", "Profile"],
} as const;

export function getAppShellScreenStyle() {
  return {
    flex: 1,
    backgroundColor: APP_SHELL_VISUAL.screen.backgroundColor,
    paddingHorizontal: APP_SHELL_VISUAL.screen.paddingHorizontal,
    paddingTop: APP_SHELL_VISUAL.screen.paddingTop,
  } as const;
}

export function getAppShellContentStyle() {
  return {
    gap: APP_SHELL_VISUAL.screen.sectionGap,
  } as const;
}

export function getAppShellBottomSafeAreaStyle() {
  return {
    backgroundColor: APP_SHELL_VISUAL.screen.bottomSafeAreaBackgroundColor,
  } as const;
}

export function getBottomNavContainerStyle() {
  return {
    minHeight: APP_SHELL_VISUAL.bottomNav.height,
    borderRadius: APP_SHELL_VISUAL.bottomNav.borderRadius,
    paddingHorizontal: APP_SHELL_VISUAL.bottomNav.paddingHorizontal,
    paddingVertical: APP_SHELL_VISUAL.bottomNav.paddingVertical,
  } as const;
}
