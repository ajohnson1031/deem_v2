import { View } from "react-native";

import { useTheme } from "../themes";

import { ICON_REGISTRY } from "./Icon.registry";
import type { IconColor, IconProps, IconSize, IconWeight } from "./Icon.types";

function resolveIconSize(size: IconSize) {
  if (size === "xs") return 14;
  if (size === "sm") return 18;
  if (size === "lg") return 28;
  if (size === "xl") return 36;

  return 22;
}

function resolveIconWeight(weight: IconWeight) {
  if (weight === "bold") return 2.5;

  return 2;
}

function resolveIconColor(theme: ReturnType<typeof useTheme>, color: IconColor) {
  if (color === "accent") return theme.colors.accent.primary;
  if (color === "financial") return theme.colors.accent.financial;
  if (color === "success") return theme.colors.status.success;
  if (color === "warning") return theme.colors.status.warning;
  if (color === "error") return theme.colors.status.error;
  if (color === "pending") return theme.colors.status.pending;
  if (color === "processing") return theme.colors.status.processing;

  return theme.colors.text[color];
}

export function Icon({
  name,
  size = "md",
  color = "primary",
  weight = "regular",
  accessibilityLabel,
  decorative = true,
  style,
}: IconProps) {
  const theme = useTheme();
  const IconComponent = ICON_REGISTRY[name];

  return (
    <View
      accessible={!decorative}
      accessibilityRole={decorative ? undefined : "image"}
      accessibilityLabel={decorative ? undefined : accessibilityLabel}
      style={style}
    >
      <IconComponent
        size={resolveIconSize(size)}
        color={resolveIconColor(theme, color)}
        strokeWidth={resolveIconWeight(weight)}
      />
    </View>
  );
}
