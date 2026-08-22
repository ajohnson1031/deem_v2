import { ActivityIndicator, Pressable } from "react-native";

import { Inline } from "../../layouts";
import { resolveButton } from "../../resolvers/button";
import { useTheme } from "../../themes";
import { Surface } from "../Surface";
import { Text } from "../Text";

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
  const isDisabled = disabled || loading;
  const resolved = resolveButton(theme, variant, size, isDisabled);

  return (
    <Pressable
      {...props}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      style={({ pressed }) => [
        {
          opacity: isDisabled ? resolved.disabledOpacity : pressed ? resolved.pressedOpacity : 1,
          alignSelf: fullWidth ? "stretch" : "flex-start",
        },
        style,
      ]}
    >
      <Surface
        padding="none"
        radius="lg"
        border="none"
        style={{
          minHeight: resolved.height,
          paddingHorizontal: resolved.paddingHorizontal,
          backgroundColor: resolved.backgroundColor,
          borderColor: resolved.borderColor,
          borderWidth: resolved.borderWidth,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Inline gap="sm" align="center" justify="center">
          {loading ? <ActivityIndicator color={resolved.textColor} /> : leftAccessory}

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
