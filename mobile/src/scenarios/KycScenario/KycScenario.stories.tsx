import type { Meta, StoryObj } from "@storybook/react";

import { createKycModel } from "@/src/screens/kyc";

import { KycScenario } from "./KycScenario";

const noop = () => undefined;
const noopWithTwoArgs = (_a: string, _b: string) => undefined;

const meta = {
  title: "Scenarios/Kyc",
  component: KycScenario,
} satisfies Meta<typeof KycScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

const baseInput = {
  legalName: "",
  dateOfBirth: "",
  addressLine: "",
  ssnLast4: "",
  idFrontCaptured: false,
  idBackCaptured: false,
  loading: false,
};

const sharedHandlers = {
  onGetStarted: noop,
  onChangeField: noopWithTwoArgs,
  onContinuePersonalInfo: noop,
  onCaptureIdFront: noop,
  onCaptureIdBack: noop,
  onContinueIdPhoto: noop,
  onSubmit: noop,
  onRetakePhoto: noop,
  onContactSupport: noop,
  onContinueApproved: noop,
  onBack: noop,
  onCancel: noop,
};

export const Ready: Story = {
  args: {
    model: createKycModel({ ...baseInput, step: "intro" }),
    ...sharedHandlers,
  },
};

export const PersonalInfo: Story = {
  args: {
    model: createKycModel({
      ...baseInput,
      step: "personalInfo",
      legalName: "Aaron Johnson",
      dateOfBirth: "04/12/1994",
    }),
    ...sharedHandlers,
  },
};

export const IdPhoto: Story = {
  args: {
    model: createKycModel({
      ...baseInput,
      step: "idPhoto",
      legalName: "Aaron Johnson",
      dateOfBirth: "04/12/1994",
      addressLine: "123 Main St",
      ssnLast4: "1234",
      idFrontCaptured: true,
    }),
    ...sharedHandlers,
  },
};

export const Review: Story = {
  args: {
    model: createKycModel({
      ...baseInput,
      step: "review",
      legalName: "Aaron Johnson",
      dateOfBirth: "04/12/1994",
      addressLine: "123 Main St",
      ssnLast4: "1234",
      idFrontCaptured: true,
      idBackCaptured: true,
    }),
    ...sharedHandlers,
  },
};

export const Pending: Story = {
  args: {
    model: createKycModel({
      ...baseInput,
      step: "pending",
      legalName: "Aaron Johnson",
      dateOfBirth: "04/12/1994",
      addressLine: "123 Main St",
      ssnLast4: "1234",
      idFrontCaptured: true,
      idBackCaptured: true,
    }),
    ...sharedHandlers,
  },
};

export const Approved: Story = {
  args: {
    model: createKycModel({
      ...baseInput,
      step: "approved",
      idFrontCaptured: true,
      idBackCaptured: true,
    }),
    ...sharedHandlers,
  },
};

export const Error: Story = {
  args: {
    model: createKycModel({
      ...baseInput,
      step: "rejected",
      idFrontCaptured: true,
      idBackCaptured: true,
      rejectionReason: "KYC_ID_UNREADABLE",
    }),
    ...sharedHandlers,
  },
};

export const VisualQA: Story = {
  args: {
    model: createKycModel({
      ...baseInput,
      step: "review",
      legalName: "A Very Long Legal Name That Might Wrap Across Lines",
      dateOfBirth: "01/01/1990",
      addressLine: "1234 Some Extremely Long Street Address, Apartment 56B, Some City, ST 00000",
      ssnLast4: "6789",
      idFrontCaptured: true,
      idBackCaptured: true,
    }),
    ...sharedHandlers,
  },
};
