import type { PropsWithChildren } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";

import type { ElevationToken, RadiusToken, SpaceToken } from "../../tokens";

export type SurfaceVariant = "primary" | "secondary" | "elevated" | "inverse";
export type SurfaceBorder = "none" | "subtle" | "default" | "strong";

export type SurfaceProps = PropsWithChildren<
  Omit<ViewProps, "style"> & {
    variant?: SurfaceVariant;
    elevation?: ElevationToken;
    padding?: SpaceToken;
    radius?: RadiusToken;
    gap?: SpaceToken;
    border?: SurfaceBorder;
    style?: StyleProp<ViewStyle>;
  }
>;
