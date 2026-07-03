import { Icon } from "../../../icons";
import { Inline, Stack } from "../../../layouts";
import { Surface, Text } from "../../../primitives";
import { useTheme } from "../../../themes";

import { getGiftCardAccent } from "./GiftCard.styles";
import type { GiftCardProps } from "./GiftCard.types";

export function GiftCard({
  brand,
  last4,
  balanceLabel,
  network = "unknown",
  statusLabel,
  action,
  style,
}: GiftCardProps) {
  const theme = useTheme();
  const accent = getGiftCardAccent(theme, network);

  return (
    <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="md" style={style}>
      <Inline align="flex-start" justify="space-between" gap="md">
        <Inline
          align="flex-start"
          gap="md"
          style={{
            flex: 1,
            minWidth: 0,
          }}
        >
          <Surface
            variant="secondary"
            padding="sm"
            radius="lg"
            style={{
              backgroundColor: `${accent}18`,
              flexShrink: 0,
            }}
          >
            <Icon name="card" color="financial" decorative />
          </Surface>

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
              {brand}
            </Text>

            {last4 ? (
              <Text variant="caption" color="secondary">
                •••• {last4}
              </Text>
            ) : null}
          </Stack>
        </Inline>

        {statusLabel ? (
          <Text
            variant="caption"
            color="secondary"
            align="right"
            style={{
              maxWidth: "34%",
              flexShrink: 1,
            }}
          >
            {statusLabel}
          </Text>
        ) : null}
      </Inline>

      <Inline align="flex-start" justify="space-between" gap="md">
        {balanceLabel ? (
          <Text
            variant="headingMedium"
            style={{
              flex: 1,
              minWidth: 0,
              flexShrink: 1,
            }}
          >
            {balanceLabel}
          </Text>
        ) : (
          <Text
            variant="bodySmall"
            color="secondary"
            style={{
              flex: 1,
              minWidth: 0,
              flexShrink: 1,
            }}
          >
            Balance unavailable
          </Text>
        )}

        {action}
      </Inline>
    </Surface>
  );
}
