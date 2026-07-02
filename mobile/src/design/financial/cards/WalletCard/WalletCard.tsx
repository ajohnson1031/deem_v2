import { Icon } from "../../../icons";
import { Inline, Stack } from "../../../layouts";
import { Surface, Text } from "../../../primitives";

import type { WalletCardProps } from "./WalletCard.types";

export function WalletCard({
  title = "Wallet balance",
  fiatValue,
  cryptoValue,
  subtitle,
  trendLabel,
  action,
  style,
}: WalletCardProps) {
  return (
    <Surface variant="inverse" padding="xl" radius="xl" elevation="card" gap="lg" style={style}>
      <Inline align="center" justify="space-between">
        <Stack gap="xs">
          <Text variant="label" color="inverse">
            {title}
          </Text>
          {subtitle ? (
            <Text variant="caption" color="inverse">
              {subtitle}
            </Text>
          ) : null}
        </Stack>

        <Icon name="wallet" color="inverse" decorative />
      </Inline>

      <Stack gap="xs">
        <Text variant="displayMedium" color="inverse">
          {fiatValue}
        </Text>
        <Text variant="bodySmall" color="inverse">
          {cryptoValue}
        </Text>
      </Stack>

      <Inline align="center" justify="space-between">
        {trendLabel ? (
          <Text variant="caption" color="inverse">
            {trendLabel}
          </Text>
        ) : null}

        {action}
      </Inline>
    </Surface>
  );
}
