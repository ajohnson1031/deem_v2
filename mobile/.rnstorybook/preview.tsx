import type { Preview } from "@storybook/react";
import { ScrollView } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { DesignThemeProvider, useTheme } from "../src/design";

type StoryWrapperProps = {
  children: React.ReactNode;
};

function StoryCanvas({ children }: StoryWrapperProps) {
  const theme = useTheme();

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: theme.colors.surface.primary,
      }}
      contentContainerStyle={{
        padding: theme.spacing.xl,
      }}
    >
      {children}
    </ScrollView>
  );
}

const preview: Preview = {
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Deem theme mode",
      defaultValue: "light",
    },
  },
  decorators: [
    (Story, context) => {
      const preference = context.globals.theme === "dark" ? "dark" : "light";

      return (
        <SafeAreaProvider>
          <DesignThemeProvider preference={preference}>
            <StoryCanvas>
              <Story />
            </StoryCanvas>
          </DesignThemeProvider>
        </SafeAreaProvider>
      );
    },
  ],
};

export default preview;
