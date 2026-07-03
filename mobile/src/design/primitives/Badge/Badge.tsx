import { View } from "react-native";

import { resolveBadge } from "../../resolvers/badge";
import { useTheme } from "../../themes";
import { Text } from "../Text";

import type { BadgeProps } from "./Badge.types";

export function Badge({ children, tone = "neutral", size = "sm", style }: BadgeProps) {
  const theme = useTheme();
  const resolved = resolveBadge(theme, tone, size);

  return (
    <View
      style={[
        {
          alignSelf: resolved.alignSelf,
          borderRadius: resolved.borderRadius,
          borderWidth: resolved.borderWidth,
          backgroundColor: resolved.backgroundColor,
          borderColor: resolved.borderColor,
          paddingHorizontal: resolved.paddingHorizontal,
          paddingVertical: resolved.paddingVertical,
        },
        style,
      ]}
    >
      <Text variant={resolved.textVariant} style={{ color: resolved.textColor }}>
        {children}
      </Text>
    </View>
  );
}
