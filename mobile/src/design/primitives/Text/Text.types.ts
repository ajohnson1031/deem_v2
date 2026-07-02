import type { TextProps, TextStyle } from "react-native";

import type { TypographyToken } from "../../tokens";

export type TextColor =
  | "primary"
  | "secondary"
  | "tertiary"
  | "inverse"
  | "success"
  | "warning"
  | "error"
  | "pending"
  | "processing";

export type TextWeight = TextStyle["fontWeight"];

export type DeemTextProps = TextProps & {
  variant?: TypographyToken;
  color?: TextColor;
  align?: TextStyle["textAlign"];
  weight?: TextWeight;
};
