import type { darkColors, lightColors } from "../tokens/colors";
import type { elevation } from "../tokens/elevation";
import type { motion } from "../tokens/motion";
import type { opacity } from "../tokens/opacity";
import type { radius } from "../tokens/radius";
import type { space } from "../tokens/spacing";
import type { typography } from "../tokens/typography";

export type ThemeMode = "light" | "dark";

export type DesignTheme = {
  mode: ThemeMode;
  colors: typeof lightColors | typeof darkColors;
  spacing: typeof space;
  typography: typeof typography;
  radius: typeof radius;
  elevation: typeof elevation;
  motion: typeof motion;
  opacity: typeof opacity;
};
