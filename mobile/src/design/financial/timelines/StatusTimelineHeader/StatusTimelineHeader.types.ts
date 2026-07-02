import type { ViewStyle } from "react-native";

export type StatusTimelineTone = "success" | "warning" | "error" | "pending" | "processing";

export type StatusTimelineHeaderProps = {
  status: string;
  subtitle?: string;
  eta?: string;
  progress?: number;
  tone?: StatusTimelineTone;
  style?: ViewStyle;
};
