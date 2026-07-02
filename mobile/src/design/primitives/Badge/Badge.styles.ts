import type { DesignTheme } from "../../themes";

import type { BadgeSize, BadgeTone } from "./Badge.types";

export function getBadgeColors(theme: DesignTheme, tone: BadgeTone) {
  if (tone === "success") {
    return {
      backgroundColor: `${theme.colors.status.success}22`,
      textColor: theme.colors.status.success,
      borderColor: `${theme.colors.status.success}55`,
    };
  }

  if (tone === "warning") {
    return {
      backgroundColor: `${theme.colors.status.warning}22`,
      textColor: theme.colors.status.warning,
      borderColor: `${theme.colors.status.warning}55`,
    };
  }

  if (tone === "error") {
    return {
      backgroundColor: `${theme.colors.status.error}22`,
      textColor: theme.colors.status.error,
      borderColor: `${theme.colors.status.error}55`,
    };
  }

  if (tone === "pending") {
    return {
      backgroundColor: `${theme.colors.status.pending}22`,
      textColor: theme.colors.status.pending,
      borderColor: `${theme.colors.status.pending}55`,
    };
  }

  if (tone === "processing") {
    return {
      backgroundColor: `${theme.colors.status.processing}22`,
      textColor: theme.colors.status.processing,
      borderColor: `${theme.colors.status.processing}55`,
    };
  }

  if (tone === "info") {
    return {
      backgroundColor: `${theme.colors.accent.info}22`,
      textColor: theme.colors.accent.info,
      borderColor: `${theme.colors.accent.info}55`,
    };
  }

  return {
    backgroundColor: theme.colors.surface.secondary,
    textColor: theme.colors.text.secondary,
    borderColor: theme.colors.border.default,
  };
}

export function getBadgeSize(theme: DesignTheme, size: BadgeSize) {
  if (size === "sm") {
    return {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      textVariant: "caption" as const,
    };
  }

  return {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    textVariant: "label" as const,
  };
}
