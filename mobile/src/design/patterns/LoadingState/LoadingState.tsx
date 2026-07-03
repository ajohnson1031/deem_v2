import { ActivityIndicator } from "react-native";

import { Stack } from "../../layouts";
import { Surface, Text } from "../../primitives";
import { useTheme } from "../../themes";

import type { LoadingStateProps } from "./LoadingState.types";

export function LoadingState({ title = "Loading", description, style }: LoadingStateProps) {
  const theme = useTheme();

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
      <ActivityIndicator color={theme.colors.accent.primary} />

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
    </Surface>
  );
}
