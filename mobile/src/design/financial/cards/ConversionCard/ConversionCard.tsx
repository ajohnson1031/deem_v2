import { Icon } from "../../../icons";
import { Inline, Stack } from "../../../layouts";
import { Badge, Surface, Text } from "../../../primitives";

import { getConversionBadgeTone } from "./ConversionCard.styles";
import type { ConversionCardProps } from "./ConversionCard.types";

function iconForTone(tone: ConversionCardProps["tone"]) {
  if (tone === "success") return "success";
  if (tone === "warning") return "warning";
  if (tone === "error") return "error";
  if (tone === "pending") return "pending";
  if (tone === "processing") return "loader";

  return "receipt";
}

export function ConversionCard({
  title,
  subtitle,
  amountLabel,
  statusLabel,
  tone = "neutral",
  timestampLabel,
  action,
  style,
}: ConversionCardProps) {
  return (
    <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="md" style={style}>
      <Inline align="flex-start" justify="space-between">
        <Inline align="flex-start" gap="md" style={{ flex: 1 }}>
          <Icon name={iconForTone(tone)} color={tone === "neutral" ? "secondary" : tone} />

          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="title">{title}</Text>
            {subtitle ? (
              <Text variant="bodySmall" color="secondary">
                {subtitle}
              </Text>
            ) : null}
          </Stack>
        </Inline>

        <Badge tone={getConversionBadgeTone(tone)}>{statusLabel}</Badge>
      </Inline>

      <Inline align="center" justify="space-between">
        <Stack gap="xs">
          {amountLabel ? <Text variant="headingMedium">{amountLabel}</Text> : null}
          {timestampLabel ? (
            <Text variant="caption" color="secondary">
              {timestampLabel}
            </Text>
          ) : null}
        </Stack>

        {action}
      </Inline>
    </Surface>
  );
}
