import type { ViewStyle } from "react-native";

import type { SurfaceBorder, SurfaceVariant } from "../primitives/Surface/Surface.types";
import type { DesignTheme } from "../themes";
import type { ElevationToken, RadiusToken, SpaceToken } from "../tokens";

export type ResolveSurfaceInput = {
  variant: SurfaceVariant;
  elevation: ElevationToken;
  padding: SpaceToken;
  radius: RadiusToken;
  gap?: SpaceToken;
  border: SurfaceBorder;
};

export type ResolvedSurfaceStyle = ViewStyle;

export function resolveSurfaceBorderColor(theme: DesignTheme, border: SurfaceBorder) {
  if (border === "none") return "transparent";

  return theme.colors.border[border];
}

export function resolveSurface(
  theme: DesignTheme,
  { variant, elevation, padding, radius, gap, border }: ResolveSurfaceInput,
): ResolvedSurfaceStyle {
  return {
    backgroundColor: theme.colors.surface[variant],
    borderRadius: theme.radius[radius],
    padding: theme.spacing[padding],
    gap: gap ? theme.spacing[gap] : undefined,
    borderWidth: border === "none" ? 0 : 1,
    borderColor: resolveSurfaceBorderColor(theme, border),
    shadowColor: "#000000",
    ...theme.elevation[elevation],
  };
}
