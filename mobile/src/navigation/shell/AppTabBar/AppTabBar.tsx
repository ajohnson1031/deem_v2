import { Pressable } from "react-native";

import { Icon, Inline, Stack, Surface, Text, useTheme } from "@/src/design";

import { getAppShellTabs } from "../../appShell";
import type { AppTabBarProps } from "./AppTabBar.types";

export function AppTabBar({ destinations, activeKey, onSelect, style }: AppTabBarProps) {
  const theme = useTheme();
  const tabs = getAppShellTabs(destinations, activeKey);

  return (
    <Surface
      variant="elevated"
      elevation="card"
      padding="sm"
      radius="xl"
      border="default"
      style={style}
    >
      <Inline gap="xs" align="center" justify="space-between">
        {tabs.map((tab) => {
          const { destination, selected } = tab;

          return (
            <Pressable
              key={tab.key}
              accessibilityRole="tab"
              accessibilityLabel={tab.accessibilityLabel}
              accessibilityState={{ selected }}
              testID={tab.testID}
              onPress={() => onSelect?.(destination)}
              style={({ pressed }) => [
                {
                  flex: 1,
                  minWidth: 0,
                  minHeight: 56,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: theme.radius.lg,
                  paddingHorizontal: theme.spacing.xs,
                  paddingVertical: theme.spacing.sm,
                  backgroundColor: selected ? theme.colors.surface.secondary : "transparent",
                  opacity: pressed ? theme.opacity.pressed : 1,
                },
              ]}
            >
              <Stack gap="xs" align="center" style={{ minWidth: 0 }}>
                <Icon
                  name={destination.iconName}
                  size="sm"
                  color={selected ? "accent" : "secondary"}
                  weight={selected ? "bold" : "regular"}
                  decorative
                />

                <Text
                  variant="caption"
                  color="secondary"
                  weight={selected ? "800" : "700"}
                  align="center"
                  numberOfLines={1}
                  style={{
                    maxWidth: "100%",
                    color: selected ? theme.colors.accent.primary : theme.colors.text.secondary,
                  }}
                >
                  {destination.shortLabel}
                </Text>
              </Stack>
            </Pressable>
          );
        })}
      </Inline>
    </Surface>
  );
}
