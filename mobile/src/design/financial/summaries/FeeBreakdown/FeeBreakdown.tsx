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
          <Inline
            key={`${row.label}-${row.value}`}
            align="flex-start"
            justify="space-between"
            gap="md"
          >
            <Stack
              gap="xs"
              style={{
                flex: 1,
                minWidth: 0,
              }}
            >
              <Text
                variant="bodySmall"
                color="secondary"
                style={{
                  flexShrink: 1,
                }}
              >
                {row.label}
              </Text>

              {row.helperText ? (
                <Text
                  variant="caption"
                  color="tertiary"
                  style={{
                    flexShrink: 1,
                  }}
                >
                  {row.helperText}
                </Text>
              ) : null}
            </Stack>

            <Text
              variant="bodySmall"
              color={getValueColor(row)}
              weight="700"
              align="right"
              style={{
                maxWidth: "42%",
                flexShrink: 1,
              }}
            >
              {row.value}
            </Text>
          </Inline>
        ))}
      </Stack>

      {total ? (
        <>
          <Divider spacing="sm" />

          <Inline align="flex-start" justify="space-between" gap="md">
            <Stack
              gap="xs"
              style={{
                flex: 1,
                minWidth: 0,
              }}
            >
              <Text
                variant="title"
                style={{
                  flexShrink: 1,
                }}
              >
                {total.label}
              </Text>

              {total.helperText ? (
                <Text
                  variant="caption"
                  color="secondary"
                  style={{
                    flexShrink: 1,
                  }}
                >
                  {total.helperText}
                </Text>
              ) : null}
            </Stack>

            <Text
              variant="title"
              align="right"
              style={{
                maxWidth: "42%",
                flexShrink: 1,
              }}
            >
              {total.value}
            </Text>
          </Inline>
        </>
      ) : null}
    </Surface>
  );
}
