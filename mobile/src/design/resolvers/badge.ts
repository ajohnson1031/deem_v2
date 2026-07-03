import type { ViewStyle } from "react-native";

import type { BadgeSize, BadgeTone } from "../primitives/Badge/Badge.types";
import type { DesignTheme } from "../themes";
import type { TypographyToken } from "../tokens";

export type ResolvedBadgeColors = {
  backgroundColor: string;
  textColor: string;
  borderColor: string;
};

export type ResolvedBadgeSize = {
  paddingHorizontal: number;
  paddingVertical: number;
  textVariant: TypographyToken;
};

export type ResolvedBadgeStyle = ResolvedBadgeColors &
  ResolvedBadgeSize & {
    alignSelf: ViewStyle["alignSelf"];
    borderRadius: number;
    borderWidth: number;
  };

export function resolveBadgeColors(theme: DesignTheme, tone: BadgeTone): ResolvedBadgeColors {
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

export function resolveBadgeSize(theme: DesignTheme, size: BadgeSize): ResolvedBadgeSize {
  if (size === "sm") {
    return {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      textVariant: "caption",
    };
  }

  return {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    textVariant: "label",
  };
}

export function resolveBadge(
  theme: DesignTheme,
  tone: BadgeTone,
  size: BadgeSize,
): ResolvedBadgeStyle {
  return {
    ...resolveBadgeColors(theme, tone),
    ...resolveBadgeSize(theme, size),
    alignSelf: "flex-start",
    borderRadius: theme.radius.round,
    borderWidth: 1,
  };
}
