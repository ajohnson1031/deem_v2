import { Pressable } from "react-native";

import { resolveChip } from "../../resolvers/chip";
import { useTheme } from "../../themes";
import { Text } from "../Text";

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
  const resolved = resolveChip(theme, tone, selected);

  return (
    <Pressable
      {...props}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      style={({ pressed }) => [
        {
          alignSelf: resolved.alignSelf,
          borderRadius: resolved.borderRadius,
          borderWidth: resolved.borderWidth,
          borderColor: resolved.borderColor,
          backgroundColor: resolved.backgroundColor,
          paddingHorizontal: resolved.paddingHorizontal,
          paddingVertical: resolved.paddingVertical,
          opacity: disabled ? resolved.disabledOpacity : pressed ? resolved.pressedOpacity : 1,
        },
        style,
      ]}
    >
      <Text variant="label" style={{ color: resolved.textColor }}>
        {children}
      </Text>
    </Pressable>
  );
}
