import { elevation, lightColors, motion, opacity, radius, space, typography } from "../tokens";

import type { DesignTheme } from "./types";

export const lightTheme: DesignTheme = {
  mode: "light",
  colors: lightColors,
  spacing: space,
  typography,
  radius,
  elevation,
  motion,
  opacity,
};
