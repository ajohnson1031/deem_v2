import type { DesignTheme } from "../../themes";

import type { ChipTone } from "./Chip.types";

export function getChipColors(theme: DesignTheme, tone: ChipTone, selected: boolean) {
  if (!selected) {
    return {
      backgroundColor: "transparent",
      textColor: theme.colors.text.secondary,
      borderColor: theme.colors.border.default,
    };
  }

  if (tone === "success") {
    return {
      backgroundColor: theme.colors.status.success,
      textColor: theme.colors.text.inverse,
      borderColor: theme.colors.status.success,
    };
  }

  if (tone === "warning") {
    return {
      backgroundColor: theme.colors.status.warning,
      textColor: theme.colors.text.inverse,
      borderColor: theme.colors.status.warning,
    };
  }

  if (tone === "error") {
    return {
      backgroundColor: theme.colors.status.error,
      textColor: theme.colors.text.inverse,
      borderColor: theme.colors.status.error,
    };
  }

  if (tone === "primary") {
    return {
      backgroundColor: theme.colors.accent.primary,
      textColor: theme.colors.text.inverse,
      borderColor: theme.colors.accent.primary,
    };
  }

  return {
    backgroundColor: theme.colors.surface.secondary,
    textColor: theme.colors.text.primary,
    borderColor: theme.colors.border.strong,
  };
}
