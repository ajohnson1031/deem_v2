import { Pressable } from "react-native";

import { useTheme } from "../../themes";
import { opacity } from "../../tokens";
import { Surface } from "../Surface";

import type { IconButtonProps } from "./IconButton.types";

export function IconButton({
  icon,
  variant = "ghost",
  size = "md",
  disabled = false,
  accessibilityLabel,
  style,
  ...props
}: IconButtonProps) {
  const theme = useTheme();
  const dimension = size === "lg" ? 56 : 48;

  const backgroundColor =
    variant === "secondary"
      ? theme.colors.surface.secondary
      : variant === "danger"
        ? theme.colors.status.error
        : "transparent";

  return (
    <Pressable
      {...props}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        {
          opacity: disabled ? opacity.disabled : pressed ? opacity.pressed : 1,
        },
        style,
      ]}
    >
      <Surface
        padding="none"
        radius="round"
        border={variant === "secondary" ? "default" : "none"}
        style={{
          width: dimension,
          height: dimension,
          backgroundColor,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </Surface>
    </Pressable>
  );
}
