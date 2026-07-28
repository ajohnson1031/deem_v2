import type { Meta, StoryObj } from "@storybook/react";

import { createAddCardModel } from "@/src/screens/addCard";

import { AddCardScenario } from "./AddCardScenario";

const noop = () => undefined;

const baseHandlers = {
  onSelectType: noop,
  onChangeBrand: noop,
  onChangeLast4: noop,
  onScanCard: noop,
  onEnterManually: noop,
  onCancelScan: noop,
  onContinue: noop,
  onRetry: noop,
  onGoToQuote: noop,
  onBack: noop,
  onViewLinkedCard: noop,
  onTryDifferentCard: noop,
};

const meta = {
  title: "Scenarios/Add Card",
  component: AddCardScenario,
} satisfies Meta<typeof AddCardScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createAddCardModel({
      screenState: "scan",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
    }),
    ...baseHandlers,
  },
};

export const Scanning: Story = {
  args: {
    model: createAddCardModel({
      screenState: "scanning",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: true,
    }),
    ...baseHandlers,
  },
};

export const Detected: Story = {
  args: {
    model: createAddCardModel({
      screenState: "detected",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
      detectedCard: { brand: "Visa", last4: "4242" },
    }),
    ...baseHandlers,
  },
};

export const Error: Story = {
  args: {
    model: createAddCardModel({
      screenState: "scanFailed",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
    }),
    ...baseHandlers,
  },
};

export const ManualEmpty: Story = {
  args: {
    model: createAddCardModel({
      screenState: "manual",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
    }),
    ...baseHandlers,
  },
};

export const ManualFilled: Story = {
  args: {
    model: createAddCardModel({
      screenState: "manual",
      type: "STORE",
      brand: "Amazon",
      last4: "5678",
      loading: false,
    }),
    ...baseHandlers,
  },
};

export const ManualLoading: Story = {
  args: {
    model: createAddCardModel({
      screenState: "manual",
      type: "STORE",
      brand: "Amazon",
      last4: "5678",
      loading: true,
    }),
    ...baseHandlers,
  },
};

export const BalanceReady: Story = {
  args: {
    model: createAddCardModel({
      screenState: "balanceReady",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
      detectedCard: { brand: "Visa", last4: "4242" },
      balanceCents: 12345,
    }),
    ...baseHandlers,
  },
};

export const BalanceFailed: Story = {
  args: {
    model: createAddCardModel({
      screenState: "balanceFailed",
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
    }),
    ...baseHandlers,
  },
};

export const AlreadyLinked: Story = {
  args: {
    model: createAddCardModel({
      screenState: "alreadyLinked",
      type: "OPEN_LOOP",
      brand: "Visa",
      last4: "1234",
      loading: false,
      detectedCard: { brand: "Visa", last4: "1234" },
    }),
    ...baseHandlers,
  },
};

export const VisualQA: Story = {
  args: {
    model: createAddCardModel({
      screenState: "manual",
      type: "STORE",
      brand: "Very Long Retailer Gift Card Brand For Layout Validation",
      last4: "9999",
      loading: true,
    }),
    ...baseHandlers,
  },
};
