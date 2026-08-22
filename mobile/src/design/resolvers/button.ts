import type { ButtonSize, ButtonVariant } from "../primitives/Button/Button.types";
import type { DesignTheme } from "../themes";

export type ResolvedButtonStyle = {
  backgroundColor: string;
  textColor: string;
  borderColor: string;
  borderWidth: number;
  height: number;
  paddingHorizontal: number;
  disabledOpacity: number;
  pressedOpacity: number;
};

export function resolveButton(
  theme: DesignTheme,
  variant: ButtonVariant,
  size: ButtonSize,
  disabled = false,
): ResolvedButtonStyle {
  const height = size === "lg" ? 56 : 48;

  const base = {
    height,
    paddingHorizontal: theme.spacing.lg,
    disabledOpacity: theme.opacity.disabled,
    pressedOpacity: theme.opacity.pressed,
  };

  switch (variant) {
    case "primary": {
      // Disabled primary is a distinct gray fill, not a dimmed teal — a
      // washed-out/lighter teal reads as the color-drift bug documented in
      // docs/design/design-tokens.md, not a legitimate in-between state.
      // disabledOpacity is 1 here so Button doesn't also fade this on top.
      if (disabled) {
        return {
          ...base,
          backgroundColor: "#E3E6EB",
          textColor: theme.colors.text.tertiary,
          borderColor: "transparent",
          borderWidth: 0,
          disabledOpacity: 1,
        };
      }

      return {
        ...base,
        backgroundColor: theme.colors.accent.primary,
        textColor: theme.colors.text.inverse,
        borderColor: "transparent",
        borderWidth: 0,
      };
    }

    case "secondary":
      return {
        ...base,
        // Secondary buttons intentionally use the primary surface so they remain
        // visibly interactive inside secondary/elevated cards and state panels.
        backgroundColor: theme.colors.surface.primary,
        textColor: theme.colors.text.primary,
        borderColor: theme.colors.border.default,
        borderWidth: 1,
      };

    case "danger":
      return {
        ...base,
        backgroundColor: theme.colors.status.error,
        textColor: theme.colors.text.inverse,
        borderColor: "transparent",
        borderWidth: 0,
      };

    case "ghost":
      return {
        ...base,
        backgroundColor: "transparent",
        textColor: theme.colors.accent.primary,
        borderColor: "transparent",
        borderWidth: 0,
      };

    // Ghost-style but blue — used for a secondary action that needs its own
    // identity next to a primary CTA (e.g. "Enter Manually" beside "Scan
    // Card"), where reusing ghost's teal text would read as a second
    // primary action rather than a distinct alternative.
    case "info":
      return {
        ...base,
        backgroundColor: "transparent",
        textColor: theme.colors.accent.financial,
        borderColor: "transparent",
        borderWidth: 0,
      };

    default:
      return {
        ...base,
        backgroundColor: theme.colors.surface.primary,
        textColor: theme.colors.text.primary,
        borderColor: theme.colors.border.default,
        borderWidth: 1,
      };
  }
}
