import { Icon } from "../../icons";
import { Stack } from "../../layouts";
import { Surface, Text } from "../../primitives";

import type { ErrorStateProps } from "./ErrorState.types";

export function ErrorState({
  title = "Something went wrong",
  description,
  action,
  secondaryAction,
  style,
}: ErrorStateProps) {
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
        <Icon name="error" size="lg" color="error" decorative />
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
