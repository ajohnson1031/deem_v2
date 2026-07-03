import { Icon } from "../../icons";
import { Stack } from "../../layouts";
import { Surface, Text } from "../../primitives";

import type { EmptyStateProps } from "./EmptyState.types";

export function EmptyState({
  icon = "info",
  title,
  description,
  action,
  secondaryAction,
  style,
}: EmptyStateProps) {
  return (
    <Surface
      variant="secondary"
      padding="xl"
      radius="xl"
      border="default"
      gap="lg"
      style={[
        {
          alignItems: "center",
        },
        style,
      ]}
    >
      <Surface variant="elevated" padding="md" radius="round" border="default">
        <Icon name={icon} size="lg" color="accent" decorative />
      </Surface>

      <Stack gap="sm" align="center">
        <Text variant="title" align="center">
          {title}
        </Text>

        {description ? (
          <Text variant="bodySmall" color="secondary" align="center">
            {description}
          </Text>
        ) : null}
      </Stack>

      {action ? <Stack align="center">{action}</Stack> : null}

      {secondaryAction ? <Stack align="center">{secondaryAction}</Stack> : null}
    </Surface>
  );
}
