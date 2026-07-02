import { Inline, Stack } from "../../../layouts";
import { Surface, Text } from "../../../primitives";

import type { BalanceHeaderProps } from "./BalanceHeader.types";

export function BalanceHeader({
  title,
  primaryValue,
  secondaryValue,
  trend,
  meta,
  action,
  style,
}: BalanceHeaderProps) {
  return (
    <Surface variant="elevated" padding="xl" radius="xl" border="default" gap="lg" style={style}>
      <Inline align="flex-start" justify="space-between">
        <Stack gap="xs" style={{ flex: 1 }}>
          <Text variant="label" color="secondary">
            {title}
          </Text>

          {meta ? (
            <Text variant="caption" color="tertiary">
              {meta}
            </Text>
          ) : null}
        </Stack>

        {action}
      </Inline>

      <Stack gap="xs">
        <Text variant="displayMedium">{primaryValue}</Text>

        {secondaryValue ? (
          <Text variant="bodySmall" color="secondary">
            {secondaryValue}
          </Text>
        ) : null}
      </Stack>

      {trend ? (
        <Text variant="caption" color="processing">
          {trend}
        </Text>
      ) : null}
    </Surface>
  );
}
