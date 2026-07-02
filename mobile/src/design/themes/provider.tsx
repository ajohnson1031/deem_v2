import { createContext, type PropsWithChildren, useContext, useMemo } from "react";
import { useColorScheme } from "react-native";

import { darkTheme } from "./dark";
import { lightTheme } from "./light";
import type { DesignTheme, ThemeMode } from "./types";

export type ThemePreference = ThemeMode | "system";

type ThemeContextValue = {
  theme: DesignTheme;
  mode: ThemeMode;
  preference: ThemePreference;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

type Props = PropsWithChildren<{
  preference?: ThemePreference;
}>;

export function DesignThemeProvider({ children, preference = "system" }: Props) {
  const systemMode = useColorScheme();

  const resolvedMode: ThemeMode =
    preference === "system" ? (systemMode === "dark" ? "dark" : "light") : preference;

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: resolvedMode === "dark" ? darkTheme : lightTheme,
      mode: resolvedMode,
      preference,
    }),
    [preference, resolvedMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useDesignTheme() {
  const value = useContext(ThemeContext);

  if (!value) {
    throw new Error("useDesignTheme must be used within DesignThemeProvider.");
  }

  return value.theme;
}

export function useThemeMode() {
  const value = useContext(ThemeContext);

  if (!value) {
    throw new Error("useThemeMode must be used within DesignThemeProvider.");
  }

  return {
    mode: value.mode,
    preference: value.preference,
  };
}
