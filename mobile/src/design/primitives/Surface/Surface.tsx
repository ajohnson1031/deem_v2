import { View } from "react-native";

import { useTheme } from "../../themes";

import type { SurfaceBorder, SurfaceProps } from "./Surface.types";

function resolveBorderColor(theme: ReturnType<typeof useTheme>, border: SurfaceBorder) {
  if (border === "none") return "transparent";

  return theme.colors.border[border];
}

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

  return (
    <View
      {...props}
      style={[
        {
          backgroundColor: theme.colors.surface[variant],
          borderRadius: theme.radius[radius],
          padding: theme.spacing[padding],
          gap: gap ? theme.spacing[gap] : undefined,
          borderWidth: border === "none" ? 0 : 1,
          borderColor: resolveBorderColor(theme, border),
          shadowColor: "#000000",
          ...theme.elevation[elevation],
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
