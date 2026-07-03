import type { Meta, StoryObj } from "@storybook/react";

import { Stack } from "../../../layouts";
import { FeeBreakdown } from "./FeeBreakdown";

const meta = {
  title: "Financial/Summaries/FeeBreakdown",
  component: FeeBreakdown,
} satisfies Meta<typeof FeeBreakdown>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: {
    rows: [],
  },
  render: () => (
    <Stack gap="lg">
      <FeeBreakdown
        title="Quote Breakdown"
        rows={[
          { label: "Gift Card Value", value: "$100.00" },
          { label: "Platform Fee", value: "-$2.00", tone: "negative" },
          { label: "Network Fee", value: "-$0.18", tone: "negative" },
        ]}
        total={{
          label: "You'll Receive",
          value: "$97.82",
          helperText: "Estimated before final provider settlement.",
        }}
      />

      <FeeBreakdown
        title="Receipt"
        rows={[
          { label: "Gift Card", value: "$250.00" },
          { label: "Fee", value: "-$4.32", tone: "negative" },
          { label: "Spread", value: "-$0.82", tone: "negative" },
        ]}
        total={{
          label: "Received",
          value: "245.33 XRP",
        }}
      />

      <FeeBreakdown
        title="Withdrawal"
        rows={[
          { label: "Wallet", value: "321 XRP" },
          { label: "Withdrawal Fee", value: "-2 XRP", tone: "negative" },
        ]}
        total={{
          label: "Received",
          value: "319 XRP",
        }}
      />
    </Stack>
  ),
};

export const States: Story = {
  args: {
    rows: [],
  },
  render: () => (
    <Stack gap="lg">
      <FeeBreakdown
        title="Zero Fees"
        rows={[
          { label: "Gift Card Value", value: "$100.00" },
          { label: "Platform Fee", value: "$0.00", tone: "muted" },
          { label: "Network Fee", value: "$0.00", tone: "muted" },
        ]}
        total={{ label: "You'll Receive", value: "$100.00" }}
      />

      <FeeBreakdown
        title="Tiny Fees"
        rows={[
          { label: "Gift Card Value", value: "$10.00" },
          { label: "Network Fee", value: "-$0.004", tone: "negative" },
        ]}
        total={{ label: "You'll Receive", value: "$9.996" }}
      />

      <FeeBreakdown
        title="With Helpers"
        rows={[
          {
            label: "Platform Fee",
            value: "-$2.00",
            tone: "negative",
            helperText: "Charged by Deem for conversion orchestration and provider handling.",
          },
          {
            label: "Network Fee",
            value: "-$0.18",
            tone: "negative",
            helperText: "Estimated and may vary at settlement time.",
          },
        ]}
        total={{
          label: "Estimated Total",
          value: "$97.82",
          helperText: "Final amount may vary slightly based on provider settlement.",
        }}
      />
    </Stack>
  ),
};

export const VisualQA: Story = {
  args: {
    rows: [],
  },
  render: () => (
    <Stack gap="lg">
      <FeeBreakdown
        title="Visual QA"
        rows={[
          {
            label: "Third Party Payment Processor Convenience Fee",
            value: "-$2.19",
            tone: "negative",
            helperText:
              "Extremely long helper text should wrap naturally and preserve row alignment without overlapping values.",
          },
          {
            label: "Promotional Credit Applied From Prior Failed Conversion",
            value: "+$18,294.91",
            tone: "positive",
          },
          {
            label: "Tiny XRP Network Fee",
            value: "-$0.00004",
            tone: "negative",
          },
          {
            label: "Zero-value Adjustment",
            value: "$0.00",
            tone: "muted",
          },
        ]}
        total={{
          label: "Total Estimated User Receives After All Adjustments",
          value: "$18,292.72",
          helperText:
            "Long total helper text validates wrapping, spacing, and visual hierarchy under stress.",
        }}
      />
    </Stack>
  ),
};
