import { Text as RNText } from "react-native";

import { useTheme } from "../../themes";

import type { DeemTextProps, TextColor } from "./Text.types";

function resolveTextColor(theme: ReturnType<typeof useTheme>, color: TextColor) {
  if (color === "success") return theme.colors.status.success;
  if (color === "warning") return theme.colors.status.warning;
  if (color === "error") return theme.colors.status.error;
  if (color === "pending") return theme.colors.status.pending;
  if (color === "processing") return theme.colors.status.processing;

  return theme.colors.text[color];
}

export function Text({
  variant = "body",
  color = "primary",
  align,
  weight,
  style,
  children,
  ...props
}: DeemTextProps) {
  const theme = useTheme();
  const typeStyle = theme.typography[variant];

  return (
    <RNText
      {...props}
      style={[
        {
          color: resolveTextColor(theme, color),
          fontSize: typeStyle.fontSize,
          lineHeight: typeStyle.lineHeight,
          fontWeight: weight ?? typeStyle.fontWeight,
          textAlign: align,
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}
