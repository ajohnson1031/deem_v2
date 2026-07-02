import type { PropsWithChildren } from "react";
import type { ViewProps, ViewStyle } from "react-native";

import type { ElevationToken, RadiusToken, SpaceToken } from "../../tokens";

export type SurfaceVariant = "primary" | "secondary" | "elevated" | "inverse";
export type SurfaceBorder = "none" | "subtle" | "default" | "strong";

export type SurfaceProps = PropsWithChildren<
  ViewProps & {
    variant?: SurfaceVariant;
    elevation?: ElevationToken;
    padding?: SpaceToken;
    radius?: RadiusToken;
    gap?: SpaceToken;
    border?: SurfaceBorder;
    style?: ViewStyle;
  }
>;
