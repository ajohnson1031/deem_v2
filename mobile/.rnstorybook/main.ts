import type { StorybookConfig } from "@storybook/react-native";

const main: StorybookConfig = {
  stories: [
    "../src/design/**/*.stories.?(ts|tsx|js|jsx)",
    "../src/navigation/**/*.stories.?(ts|tsx|js|jsx)",
    "../src/scenarios/**/*.stories.?(ts|tsx|js|jsx)",
  ],
  deviceAddons: ["@storybook/addon-ondevice-controls", "@storybook/addon-ondevice-actions"],
};

export default main;
