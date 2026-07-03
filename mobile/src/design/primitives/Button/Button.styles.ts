import type { DesignTheme } from "../../themes";

import type { ButtonSize, ButtonVariant } from "./Button.types";

export function getButtonStyle(theme: DesignTheme, variant: ButtonVariant, size: ButtonSize) {
  const height = size === "lg" ? 56 : 48;

  switch (variant) {
    case "primary":
      return {
        backgroundColor: theme.colors.accent.primary,
        textColor: theme.colors.text.inverse,
        borderColor: "transparent",
        borderWidth: 0,
        height,
      };

    case "secondary":
      return {
        // Secondary buttons intentionally use the primary surface so they remain
        // visibly interactive inside secondary/elevated cards and state panels.
        backgroundColor: theme.colors.surface.primary,
        textColor: theme.colors.text.primary,
        borderColor: theme.colors.border.default,
        borderWidth: 1,
        height,
      };

    case "danger":
      return {
        backgroundColor: theme.colors.status.error,
        textColor: theme.colors.text.inverse,
        borderColor: "transparent",
        borderWidth: 0,
        height,
      };

    case "ghost":
      return {
        backgroundColor: "transparent",
        textColor: theme.colors.accent.primary,
        borderColor: "transparent",
        borderWidth: 0,
        height,
      };

    default:
      return {
        backgroundColor: theme.colors.surface.primary,
        textColor: theme.colors.text.primary,
        borderColor: theme.colors.border.default,
        borderWidth: 1,
        height,
      };
  }
}
