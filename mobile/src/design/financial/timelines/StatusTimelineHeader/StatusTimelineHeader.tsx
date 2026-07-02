import { View } from "react-native";

import { Icon } from "../../../icons";
import { Inline, Stack } from "../../../layouts";
import { Badge, Surface, Text } from "../../../primitives";
import { useTheme } from "../../../themes";

import type { StatusTimelineHeaderProps, StatusTimelineTone } from "./StatusTimelineHeader.types";

function iconForTone(tone: StatusTimelineTone) {
  if (tone === "success") return "success";
  if (tone === "warning") return "warning";
  if (tone === "error") return "error";
  if (tone === "pending") return "pending";

  return "loader";
}

function clampProgress(progress?: number) {
  if (typeof progress !== "number") return undefined;
  if (progress < 0) return 0;
  if (progress > 1) return 1;

  return progress;
}

export function StatusTimelineHeader({
  status,
  subtitle,
  eta,
  progress,
  tone = "processing",
  style,
}: StatusTimelineHeaderProps) {
  const theme = useTheme();
  const safeProgress = clampProgress(progress);

  return (
    <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="md" style={style}>
      <Inline align="flex-start" justify="space-between">
        <Inline align="center" gap="md" style={{ flex: 1 }}>
          <Icon name={iconForTone(tone)} color={tone} />

          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="title">{status}</Text>

            {subtitle ? (
              <Text variant="bodySmall" color="secondary">
                {subtitle}
              </Text>
            ) : null}
          </Stack>
        </Inline>

        <Badge tone={tone}>{status}</Badge>
      </Inline>

      {typeof safeProgress === "number" ? (
        <View
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 0, max: 100, now: Math.round(safeProgress * 100) }}
          style={{
            height: 8,
            borderRadius: theme.radius.round,
            backgroundColor: theme.colors.surface.secondary,
            overflow: "hidden",
          }}
        >
          <View
            style={{
              width: `${safeProgress * 100}%`,
              height: "100%",
              borderRadius: theme.radius.round,
              backgroundColor: theme.colors.status[tone],
            }}
          />
        </View>
      ) : null}

      {eta ? (
        <Text variant="caption" color="secondary">
          {eta}
        </Text>
      ) : null}
    </Surface>
  );
}
