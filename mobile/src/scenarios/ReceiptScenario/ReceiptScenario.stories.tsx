import type { Meta, StoryObj } from "@storybook/react";

import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";
import { createReceiptModel } from "@/src/screens/receipt";

import { ReceiptScenario } from "./ReceiptScenario";

const noop = () => undefined;

const completedConversion: ConversionDto = {
  id: "conversion-completed",
  status: "COMPLETED",
  displayStatus: "Completed",
  displaySubtitle: "Your conversion has completed successfully.",
  processingPercent: 100,
  percentComplete: 100,
  currentStage: "COMPLETED",
  estimatedCompletionMinutes: null,
  requiresBank: false,
  isTerminal: true,
  sourceAmount: {
    cents: 7500,
    currency: "USD",
  },
  fees: {
    cents: 199,
    currency: "USD",
  },
  netAmount: {
    cents: 7301,
    currency: "USD",
  },
  xrpAmount: 102.4,
  createdAt: "2026-07-03T18:00:00.000Z",
  updatedAt: "2026-07-03T18:04:00.000Z",
};

const inProgressConversion: ConversionDto = {
  ...completedConversion,
  id: "conversion-in-progress",
  status: "PAYOUT_PENDING",
  displayStatus: "Payout pending",
  displaySubtitle: "Your payout is still being finalized.",
  processingPercent: 82,
  percentComplete: 82,
  currentStage: "PAYOUT_PENDING",
  requiresBank: false,
  isTerminal: false,
  updatedAt: "2026-07-03T18:03:00.000Z",
};

const failedConversion: ConversionDto = {
  ...completedConversion,
  id: "conversion-failed",
  status: "FAILED",
  displayStatus: "Failed",
  displaySubtitle: "The conversion could not be completed.",
  isTerminal: true,
  failureReason: "Provider declined the payout request.",
};

const timeline: ConversionTimelineItem[] = [
  {
    id: "event-1",
    kind: "status",
    type: "STATUS_CHANGED",
    to: "USER_CONFIRMED",
    at: "2026-07-03T18:00:00.000Z",
  },
  {
    id: "event-bank",
    kind: "bank",
    type: "BANK_ATTACHED",
    displayLabel: "Chase Checking",
    masked: "4321",
    at: "2026-07-03T18:02:00.000Z",
  },
  {
    id: "event-complete",
    kind: "status",
    type: "STATUS_CHANGED",
    to: "COMPLETED",
    at: "2026-07-03T18:04:00.000Z",
  },
];

const meta = {
  title: "Scenarios/Receipt",
  component: ReceiptScenario,
} satisfies Meta<typeof ReceiptScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createReceiptModel({
      conversionId: completedConversion.id,
      conversion: completedConversion,
      timeline,
      loading: false,
      error: null,
      receiptCopied: false,
    }),
    onRefresh: noop,
    onHome: noop,
    onBackToStatus: noop,
    onStartAnother: noop,
    onShareReceipt: noop,
  },
};

export const Copied: Story = {
  args: {
    model: createReceiptModel({
      conversionId: completedConversion.id,
      conversion: completedConversion,
      timeline,
      loading: false,
      error: null,
      receiptCopied: true,
    }),
    onRefresh: noop,
    onHome: noop,
    onBackToStatus: noop,
    onStartAnother: noop,
    onShareReceipt: noop,
  },
};

export const InProgress: Story = {
  args: {
    model: createReceiptModel({
      conversionId: inProgressConversion.id,
      conversion: inProgressConversion,
      timeline,
      loading: false,
      error: null,
      receiptCopied: false,
    }),
    onRefresh: noop,
    onHome: noop,
    onBackToStatus: noop,
    onStartAnother: noop,
    onShareReceipt: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createReceiptModel({
      conversionId: "conversion-loading",
      conversion: null,
      timeline: [],
      loading: true,
      error: null,
      receiptCopied: false,
    }),
    onRefresh: noop,
    onHome: noop,
    onBackToStatus: noop,
    onStartAnother: noop,
    onShareReceipt: noop,
  },
};

export const Error: Story = {
  args: {
    model: createReceiptModel({
      conversionId: "conversion-error",
      conversion: null,
      timeline: [],
      loading: false,
      error: "Unable to load receipt.",
      receiptCopied: false,
    }),
    onRefresh: noop,
    onHome: noop,
    onBackToStatus: noop,
    onStartAnother: noop,
    onShareReceipt: noop,
  },
};

export const Failed: Story = {
  args: {
    model: createReceiptModel({
      conversionId: failedConversion.id,
      conversion: failedConversion,
      timeline,
      loading: false,
      error: null,
      receiptCopied: false,
    }),
    onRefresh: noop,
    onHome: noop,
    onBackToStatus: noop,
    onStartAnother: noop,
    onShareReceipt: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createReceiptModel({
      conversionId: "conversion-visual-qa",
      conversion: {
        ...completedConversion,
        id: "conversion-visual-qa-with-a-long-receipt-id",
        sourceAmount: {
          cents: 999999,
          currency: "USD",
        },
        fees: {
          cents: 1999,
          currency: "USD",
        },
        netAmount: {
          cents: 998000,
          currency: "USD",
        },
        xrpAmount: 17941.56996,
        updatedAt: "2026-07-03T18:44:00.000Z",
      },
      timeline: [
        ...timeline,
        {
          id: "event-bank-long",
          kind: "bank",
          type: "BANK_ATTACHED",
          displayLabel: "Very Long Primary Checking Account Name From A Financial Institution",
          masked: "9876",
          at: "2026-07-03T18:05:00.000Z",
        },
      ],
      loading: false,
      error:
        "Background refresh had a transient error, but cached receipt details are still visible.",
      receiptCopied: true,
    }),
    onRefresh: noop,
    onHome: noop,
    onBackToStatus: noop,
    onStartAnother: noop,
    onShareReceipt: noop,
  },
};
