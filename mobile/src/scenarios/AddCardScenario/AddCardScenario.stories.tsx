import type { Meta, StoryObj } from "@storybook/react";

import { Stack, Text } from "@/src/design";
import { createAddCardModel } from "@/src/screens/addCard";

import { AddCardScenario } from "./AddCardScenario";

const noop = () => undefined;

const meta = {
  title: "Scenarios/AddCard",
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
    }),
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
};

export const StoreCard: Story = {
  args: {
    model: createAddCardModel({
      type: "STORE",
      brand: "Target",
      last4: "9012",
      loading: false,
      stage: "idle",
    }),
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
};

export const Creating: Story = {
  args: {
    model: createAddCardModel({
      type: "OPEN_LOOP",
      brand: "Visa",
      last4: "1234",
      loading: true,
      stage: "creating",
    }),
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
};

export const CheckingBalance: Story = {
  args: {
    model: createAddCardModel({
      type: "OPEN_LOOP",
      brand: "Visa",
      last4: "1234",
      loading: true,
      stage: "checking",
    }),
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
};

export const EmptyForm: Story = {
  args: {
    model: createAddCardModel({
      type: "OPEN_LOOP",
      brand: "",
      last4: "",
      loading: false,
      stage: "idle",
    }),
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
      brand: "Extremely Long Retailer Gift Card Brand Name",
      last4: "9876",
      loading: false,
      stage: "idle",
    }),
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
  render: (args) => (
    <Stack gap="lg">
      <Text variant="headingLarge">Add Card Visual QA</Text>
      <Text color="secondary">
        Validates long brand names, selected card type, form fields, instructions, and action
        layout.
      </Text>
      <AddCardScenario {...args} />
    </Stack>
  ),
};

export const Error: Story = {
  args: {
    model: createAddCardModel({
      type: "OPEN_LOOP",
      brand: "",
      last4: "12",
      loading: false,
      stage: "idle",
    }),
    onSelectType: noop,
    onChangeBrand: noop,
    onChangeLast4: noop,
    onSubmit: noop,
    onBack: noop,
  },
  render: (args) => (
    <Stack gap="lg">
      <Text variant="headingLarge">Add Card Error State</Text>

      <Text color="secondary">
        Represents the recovery path for incomplete or invalid card details before submission.
      </Text>

      <AddCardScenario {...args} />
    </Stack>
  ),
};
