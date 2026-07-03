import { View } from "react-native";

import { resolveSurface } from "../../resolvers/surface";
import { useTheme } from "../../themes";

import type { SurfaceProps } from "./Surface.types";

export function Surface({
  variant = "elevated",
  elevation = "none",
  padding = "lg",
  radius = "lg",
  gap,
  border = "none",
  style,
  children,
  ...props
}: SurfaceProps) {
  const theme = useTheme();
  const resolved = resolveSurface(theme, {
    variant,
    elevation,
    padding,
    radius,
    gap,
    border,
  });

  return (
    <View {...props} style={[resolved, style]}>
      {children}
    </View>
  );
}
