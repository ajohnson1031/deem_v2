import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Inline, Stack, Surface, Text, useTheme } from "@/src/design";

import { AppTabBar } from "../AppTabBar";
import type { AppShellProps } from "./AppShell.types";

export function AppShell({
  title,
  subtitle,
  showHeader = true,
  destinations,
  activeKey,
  children,
  headerAccessory,
  footer,
  onSelectDestination,
  style,
  contentStyle,
}: AppShellProps) {
  const theme = useTheme();
  const shouldRenderHeader = showHeader || Boolean(headerAccessory);

  return (
    <SafeAreaView
      edges={["top"]}
      style={[
        {
          flex: 1,
          minHeight: 640,
          backgroundColor: theme.colors.surface.primary,
        },
        style,
      ]}
    >
      <Surface
        variant="primary"
        padding="lg"
        radius="none"
        gap="lg"
        style={{
          flex: 1,
        }}
      >
        {shouldRenderHeader ? (
          <Inline align="flex-start" justify="space-between" gap="md">
            {showHeader ? (
              <Stack
                gap="xs"
                style={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <Text
                  variant="headingMedium"
                  style={{
                    flexShrink: 1,
                  }}
                >
                  {title}
                </Text>

                {subtitle ? (
                  <Text
                    variant="bodySmall"
                    color="secondary"
                    style={{
                      flexShrink: 1,
                    }}
                  >
                    {subtitle}
                  </Text>
                ) : null}
              </Stack>
            ) : (
              <View style={{ flex: 1, minWidth: 0 }} />
            )}

            {headerAccessory}
          </Inline>
        ) : null}

        <View
          style={[
            {
              flex: 1,
              minHeight: 0,
            },
            contentStyle,
          ]}
        >
          {children}
        </View>

        {footer}

        <AppTabBar
          destinations={destinations}
          activeKey={activeKey}
          onSelect={onSelectDestination}
        />
      </Surface>
    </SafeAreaView>
  );
}
