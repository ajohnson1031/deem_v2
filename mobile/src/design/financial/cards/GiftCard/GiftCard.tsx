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
      <Inline align="center" justify="space-between">
        <Inline align="center" gap="md">
          <Surface
            variant="secondary"
            padding="sm"
            radius="lg"
            style={{
              backgroundColor: `${accent}18`,
            }}
          >
            <Icon name="card" color="financial" decorative />
          </Surface>

          <Stack gap="xs">
            <Text variant="title">{brand}</Text>
            {last4 ? (
              <Text variant="caption" color="secondary">
                •••• {last4}
              </Text>
            ) : null}
          </Stack>
        </Inline>

        {statusLabel ? (
          <Text variant="caption" color="secondary">
            {statusLabel}
          </Text>
        ) : null}
      </Inline>

      <Inline align="center" justify="space-between">
        {balanceLabel ? (
          <Text variant="headingMedium">{balanceLabel}</Text>
        ) : (
          <Text variant="bodySmall" color="secondary">
            Balance unavailable
          </Text>
        )}

        {action}
      </Inline>
    </Surface>
  );
}
