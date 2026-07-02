import type { ViewStyle } from "react-native";

export type AvatarSize = "sm" | "md" | "lg";

export type AvatarProps = {
  initials?: string;
  size?: AvatarSize;
  imageUrl?: string;
  accessibilityLabel?: string;
  style?: ViewStyle;
};
