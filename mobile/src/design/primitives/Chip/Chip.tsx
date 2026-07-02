import { Pressable } from "react-native";

import { useTheme } from "../../themes";
import { opacity } from "../../tokens";
import { Text } from "../Text";

import { getChipColors } from "./Chip.styles";
import type { ChipProps } from "./Chip.types";

export function Chip({
  children,
  selected = false,
  tone = "neutral",
  disabled = false,
  style,
  ...props
}: ChipProps) {
  const theme = useTheme();
  const colors = getChipColors(theme, tone, selected);

  return (
    <Pressable
      {...props}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      style={({ pressed }) => [
        {
          alignSelf: "flex-start",
          borderRadius: theme.radius.round,
          borderWidth: 1,
          borderColor: colors.borderColor,
          backgroundColor: colors.backgroundColor,
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          opacity: disabled ? opacity.disabled : pressed ? opacity.pressed : 1,
        },
        style,
      ]}
    >
      <Text variant="label" style={{ color: colors.textColor }}>
        {children}
      </Text>
    </Pressable>
  );
}
