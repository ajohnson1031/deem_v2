import { ActivityIndicator, Pressable } from "react-native";

import { Inline } from "../../layouts";
import { useTheme } from "../../themes";
import { opacity } from "../../tokens";
import { Surface } from "../Surface";
import { Text } from "../Text";

import { getButtonStyle } from "./Button.styles";
import type { ButtonProps } from "./Button.types";

export function Button({
  children,
  variant = "primary",
  size = "lg",
  loading = false,
  disabled = false,
  fullWidth = false,
  leftAccessory,
  rightAccessory,
  style,
  ...props
}: ButtonProps) {
  const theme = useTheme();
  const resolved = getButtonStyle(theme, variant, size);
  const isDisabled = disabled || loading;

  return (
    <Pressable
      {...props}
      disabled={isDisabled}
      style={({ pressed }) => [
        {
          opacity: isDisabled ? opacity.disabled : pressed ? opacity.pressed : 1,
          alignSelf: fullWidth ? "stretch" : "flex-start",
        },
        style,
      ]}
    >
      <Surface
        padding="none"
        radius="lg"
        border={resolved.border}
        style={{
          minHeight: resolved.height,
          paddingHorizontal: theme.spacing.lg,
          backgroundColor: resolved.backgroundColor,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Inline gap="sm" align="center" justify="center">
          {loading ? <ActivityIndicator /> : leftAccessory}
          <Text
            variant="button"
            style={{
              color: resolved.textColor,
            }}
          >
            {children}
          </Text>
          {!loading ? rightAccessory : null}
        </Inline>
      </Surface>
    </Pressable>
  );
}
