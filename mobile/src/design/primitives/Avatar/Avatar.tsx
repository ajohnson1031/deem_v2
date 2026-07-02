import { Image, View } from "react-native";

import { useTheme } from "../../themes";
import { Text } from "../Text";

import { getAvatarColors, getAvatarSize, getAvatarTextVariant } from "./Avatar.styles";
import type { AvatarProps } from "./Avatar.types";

function normalizeInitials(initials?: string) {
  if (!initials) return "?";

  return initials.trim().slice(0, 2).toUpperCase();
}

export function Avatar({
  initials,
  size = "md",
  imageUrl,
  accessibilityLabel,
  style,
}: AvatarProps) {
  const theme = useTheme();
  const dimension = getAvatarSize(size);
  const textVariant = getAvatarTextVariant(size);
  const colors = getAvatarColors(theme);

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel ?? "User avatar"}
      style={[
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
          borderWidth: 1,
          borderColor: colors.borderColor,
          backgroundColor: colors.backgroundColor,
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        },
        style,
      ]}
    >
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={{
            width: dimension,
            height: dimension,
          }}
        />
      ) : (
        <Text variant={textVariant} style={{ color: colors.textColor }}>
          {normalizeInitials(initials)}
        </Text>
      )}
    </View>
  );
}
