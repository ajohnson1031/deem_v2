import { Inline, Stack } from "../../../layouts";
import { Divider, Surface, Text } from "../../../primitives";

import type { FeeBreakdownProps, FeeBreakdownRow } from "./FeeBreakdown.types";

function getValueColor(row: FeeBreakdownRow) {
  if (row.tone === "positive") return "success";
  if (row.tone === "negative") return "error";
  if (row.tone === "muted") return "secondary";

  return "primary";
}

export function FeeBreakdown({ title = "Breakdown", rows, total, style }: FeeBreakdownProps) {
  return (
    <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="md" style={style}>
      <Text variant="title">{title}</Text>

      <Stack gap="md">
        {rows.map((row) => (
          <Stack key={`${row.label}-${row.value}`} gap="xs">
            <Inline align="center" justify="space-between">
              <Text variant="bodySmall" color="secondary">
                {row.label}
              </Text>

              <Text variant="bodySmall" color={getValueColor(row)} weight="700">
                {row.value}
              </Text>
            </Inline>

            {row.helperText ? (
              <Text variant="caption" color="tertiary">
                {row.helperText}
              </Text>
            ) : null}
          </Stack>
        ))}
      </Stack>

      {total ? (
        <>
          <Divider spacing="sm" />

          <Stack gap="xs">
            <Inline align="center" justify="space-between">
              <Text variant="title">{total.label}</Text>
              <Text variant="title">{total.value}</Text>
            </Inline>

            {total.helperText ? (
              <Text variant="caption" color="secondary">
                {total.helperText}
              </Text>
            ) : null}
          </Stack>
        </>
      ) : null}
    </Surface>
  );
}
