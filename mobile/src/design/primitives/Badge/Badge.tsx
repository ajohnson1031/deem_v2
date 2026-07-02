import { View } from "react-native";

import { useTheme } from "../../themes";
import { Text } from "../Text";

import { getBadgeColors, getBadgeSize } from "./Badge.styles";
import type { BadgeProps } from "./Badge.types";

export function Badge({ children, tone = "neutral", size = "sm", style }: BadgeProps) {
  const theme = useTheme();
  const colors = getBadgeColors(theme, tone);
  const sizing = getBadgeSize(theme, size);

  return (
    <View
      style={[
        {
          alignSelf: "flex-start",
          borderRadius: theme.radius.round,
          borderWidth: 1,
          backgroundColor: colors.backgroundColor,
          borderColor: colors.borderColor,
          paddingHorizontal: sizing.paddingHorizontal,
          paddingVertical: sizing.paddingVertical,
        },
        style,
      ]}
    >
      <Text variant={sizing.textVariant} style={{ color: colors.textColor }}>
        {children}
      </Text>
    </View>
  );
}
