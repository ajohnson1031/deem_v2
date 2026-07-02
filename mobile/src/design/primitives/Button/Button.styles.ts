import type { DesignTheme } from "../../themes";

import type { ButtonSize, ButtonVariant } from "./Button.types";

export function getButtonStyle(theme: DesignTheme, variant: ButtonVariant, size: ButtonSize) {
  const height = size === "lg" ? 56 : 48;

  if (variant === "primary") {
    return {
      backgroundColor: theme.colors.accent.primary,
      textColor: theme.colors.text.inverse,
      border: "none" as const,
      height,
    };
  }

  if (variant === "secondary") {
    return {
      backgroundColor: theme.colors.surface.secondary,
      textColor: theme.colors.text.primary,
      border: "default" as const,
      height,
    };
  }

  if (variant === "danger") {
    return {
      backgroundColor: theme.colors.status.error,
      textColor: theme.colors.text.inverse,
      border: "none" as const,
      height,
    };
  }

  if (variant === "ghost") {
    return {
      backgroundColor: "transparent",
      textColor: theme.colors.accent.primary,
      border: "none" as const,
      height,
    };
  }

  return {
    backgroundColor: theme.colors.surface.secondary,
    textColor: theme.colors.text.primary,
    border: "default" as const,
    height,
  };
}
