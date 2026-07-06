import type { Meta, StoryObj } from "@storybook/react";

import { createAddCardModel } from "@/src/screens/addCard";

import { AddCardScenario } from "./AddCardScenario";

const noop = () => undefined;

const meta = {
  title: "Scenarios/Add Card",
  component: AddCardScenario,
} satisfies Meta<typeof AddCardScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createAddCardModel({
      type: "OPEN_LOOP",
      brand: "Visa",
      last4: "1234",
      loading: false,
      stage: "idle",
      entryMode: "scan",
    }),
    onSelectEntryMode: noop,
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
};

export const Manual: Story = {
  args: {
    model: createAddCardModel({
      type: "STORE",
      brand: "Amazon",
      last4: "5678",
      loading: false,
      stage: "idle",
      entryMode: "manual",
    }),
    onSelectEntryMode: noop,
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createAddCardModel({
      type: "OPEN_LOOP",
      brand: "Visa",
      last4: "1234",
      loading: true,
      stage: "checking",
      entryMode: "scan",
    }),
    onSelectEntryMode: noop,
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
};

export const Empty: Story = {
  args: {
    model: createAddCardModel({
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
      stage: "idle",
      entryMode: "scan",
    }),
    onSelectEntryMode: noop,
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
};

export const Error: Story = {
  args: {
    model: {
      ...createAddCardModel({
        type: "OPEN_LOOP",
        brand: "Visa",
        last4: "12",
        loading: false,
        stage: "idle",
        entryMode: "manual",
      }),
      subtitle: "Last 4 must be exactly four digits before continuing.",
    },
    onSelectEntryMode: noop,
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createAddCardModel({
      type: "STORE",
      brand: "Very Long Retailer Gift Card Brand For Layout Validation",
      last4: "9999",
      loading: true,
      stage: "creating",
      entryMode: "manual",
    }),
    onSelectEntryMode: noop,
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
};
