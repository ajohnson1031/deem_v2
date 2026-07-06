import type { Meta, StoryObj } from "@storybook/react";

import { createProfileModel } from "@/src/screens/profile";

import { ProfileScenario } from "./ProfileScenario";

const noop = () => undefined;

const meta = {
  title: "Scenarios/Profile",
  component: ProfileScenario,
} satisfies Meta<typeof ProfileScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createProfileModel({
      userId: "user_12345",
      kycStatus: "VERIFIED",
      isAuthenticated: true,
    }),
    onAction: noop,
  },
};

export const PendingKyc: Story = {
  args: {
    model: createProfileModel({
      userId: "user_pending",
      kycStatus: "PENDING",
      isAuthenticated: true,
    }),
    onAction: noop,
  },
};

export const Empty: Story = {
  args: {
    model: createProfileModel({
      userId: null,
      kycStatus: null,
      isAuthenticated: false,
    }),
    onAction: noop,
  },
};

export const Error: Story = {
  args: {
    model: {
      ...createProfileModel({
        userId: "user_error",
        kycStatus: "REJECTED",
        isAuthenticated: true,
      }),
      subtitle: "Some account details need attention.",
    },
    onAction: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createProfileModel({
      userId: "user_with_a_very_long_identifier_for_layout_validation_1234567890",
      kycStatus: "REJECTED",
      isAuthenticated: true,
      signingOut: true,
    }),
    onAction: noop,
  },
};
