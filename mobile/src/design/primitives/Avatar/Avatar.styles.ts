import type { DesignTheme } from "../../themes";

import type { AvatarSize } from "./Avatar.types";

export function getAvatarSize(size: AvatarSize) {
  if (size === "sm") return 32;
  if (size === "lg") return 64;

  return 48;
}

export function getAvatarTextVariant(size: AvatarSize) {
  if (size === "sm") return "caption" as const;
  if (size === "lg") return "title" as const;

  return "label" as const;
}

export function getAvatarColors(theme: DesignTheme) {
  return {
    backgroundColor: theme.colors.surface.secondary,
    borderColor: theme.colors.border.default,
    textColor: theme.colors.accent.primary,
  };
}
