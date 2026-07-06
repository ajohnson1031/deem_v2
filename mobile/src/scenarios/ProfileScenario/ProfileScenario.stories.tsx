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
      userId: "aaron.johnson1031@gmail.com",
      kycStatus: "VERIFIED",
      isAuthenticated: true,
    }),
    onAction: noop,
  },
};

export const PendingKyc: Story = {
  args: {
    model: createProfileModel({
      userId: "aaron.pending@example.com",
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
    model: createProfileModel({
      userId: "aaron.needs-review@example.com",
      kycStatus: "REJECTED",
      isAuthenticated: true,
    }),
    onAction: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createProfileModel({
      userId: "aaron.johnson.with.an.intentionally.long.identifier@example.com",
      kycStatus: "VERIFIED",
      isAuthenticated: true,
      signingOut: true,
    }),
    onAction: noop,
  },
};
