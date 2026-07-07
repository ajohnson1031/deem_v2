import type { Meta, StoryObj } from "@storybook/react";

import { AdminToolsScenario } from "./AdminToolsScenario";
import type { AdminTool } from "./AdminToolsScenario.types";

const noop = () => undefined;

const tools: AdminTool[] = [
  {
    key: "search",
    title: "Search Conversions",
    description: "Find conversions by ID, user, status, card, or linked payout account.",
    value: "Open",
  },
  {
    key: "events",
    title: "Event Diagnostics",
    description: "Inspect provider calls, ledger events, and status changes from a conversion.",
    value: "Detail",
    disabled: true,
  },
  {
    key: "reconciliation",
    title: "Reconciliation",
    description: "Review payout, ledger, and provider matching states.",
    value: "Soon",
    disabled: true,
  },
  {
    key: "health",
    title: "System Health",
    description: "Check queues, providers, workers, and operational status.",
    value: "Soon",
    disabled: true,
  },
];

const meta = {
  title: "Scenarios/Admin Tools",
  component: AdminToolsScenario,
} satisfies Meta<typeof AdminToolsScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    tools,
    onBack: noop,
    onDone: noop,
    onOpenTool: noop,
  },
};

export const EnabledTools: Story = {
  args: {
    tools: tools.map((tool) => ({
      ...tool,
      disabled: false,
      value: "Open",
    })),
    onBack: noop,
    onDone: noop,
    onOpenTool: noop,
  },
};

export const Error: Story = {
  args: {
    tools: [
      {
        key: "search",
        title: "Search Conversions",
        description: "Conversion search is temporarily unavailable. Retry after refresh.",
        value: "Retry",
      },
    ],
    onBack: noop,
    onDone: noop,
    onOpenTool: noop,
  },
};

export const VisualQA: Story = {
  args: {
    tools: [
      {
        key: "search",
        title: "Search Conversions",
        description:
          "Find conversions by an intentionally long ID, user identifier, status, card token reference, or linked payout account metadata.",
        value: "Open",
      },
      {
        key: "events",
        title: "Event Diagnostics",
        description:
          "Inspect long operational event trails from selected conversion details with provider calls, ledger events, reconciliation states, and failure messages.",
        value: "Detail",
        disabled: true,
      },
      {
        key: "reconciliation",
        title: "Reconciliation",
        description:
          "Review payout, ledger, provider, and settlement matching states with intentionally long labels for layout validation.",
        value: "Soon",
        disabled: true,
      },
      {
        key: "health",
        title: "System Health",
        description:
          "Check queues, providers, workers, and operational status across background jobs and API dependencies.",
        value: "Soon",
        disabled: true,
      },
    ],
    onBack: noop,
    onDone: noop,
    onOpenTool: noop,
  },
};

export const States = Ready;
