import type { ViewStyle } from "react-native";

import type { ChipTone } from "../primitives/Chip/Chip.types";
import type { DesignTheme } from "../themes";

export type ResolvedChipColors = {
  backgroundColor: string;
  textColor: string;
  borderColor: string;
};

export type ResolvedChipStyle = ResolvedChipColors & {
  alignSelf: ViewStyle["alignSelf"];
  borderRadius: number;
  borderWidth: number;
  paddingHorizontal: number;
  paddingVertical: number;
  disabledOpacity: number;
  pressedOpacity: number;
};

export function resolveChipColors(
  theme: DesignTheme,
  tone: ChipTone,
  selected: boolean,
): ResolvedChipColors {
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

export function resolveChip(
  theme: DesignTheme,
  tone: ChipTone,
  selected: boolean,
): ResolvedChipStyle {
  return {
    ...resolveChipColors(theme, tone, selected),
    alignSelf: "flex-start",
    borderRadius: theme.radius.round,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    disabledOpacity: theme.opacity.disabled,
    pressedOpacity: theme.opacity.pressed,
  };
}
