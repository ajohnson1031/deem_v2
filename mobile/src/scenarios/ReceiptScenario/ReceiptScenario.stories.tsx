import type { Meta, StoryObj } from "@storybook/react";

import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";
import { createReceiptModel } from "@/src/screens/receipt";

import { ReceiptScenario } from "./ReceiptScenario";

const noop = () => undefined;

const conversion: ConversionDto = {
  id: "conversion-123",
  status: "COMPLETED",
  displayStatus: "Completed",
  displaySubtitle: "XRP conversion complete.",
  processingPercent: 100,
  currentStage: "Complete",
  isTerminal: true,
  sourceAmount: { cents: 2500, currency: "USD" },
  fees: { cents: 199, currency: "USD" },
  netAmount: { cents: 2301, currency: "USD" },
  xrpAmount: 34.515,
  updatedAt: "Today, 10:14 AM",
};

const timeline: ConversionTimelineItem[] = [
  {
    id: "event-1",
    kind: "status",
    title: "Conversion started",
    message: "Your quote was accepted.",
    at: "Today, 9:41 AM",
  },
  {
    id: "event-2",
    kind: "bank",
    displayLabel: "Chase Checking",
    masked: "4321",
    title: "Bank destination attached",
    message: "Payout destination was confirmed.",
    at: "Today, 10:00 AM",
  },
  {
    id: "event-3",
    kind: "status",
    title: "Conversion completed",
    message: "XRP conversion finished successfully.",
    at: "Today, 10:14 AM",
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
      conversionId: "conversion-123",
      conversion,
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

export const Shared: Story = {
  args: {
    model: createReceiptModel({
      conversionId: "conversion-123",
      conversion,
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

export const Empty: Story = {
  args: {
    model: createReceiptModel({
      conversionId: "",
      conversion: null,
      timeline: [],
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

export const VisualQA: Story = {
  args: {
    model: createReceiptModel({
      conversionId: "conversion-with-a-very-long-identifier-for-layout-validation-1234567890",
      conversion: {
        ...conversion,
        id: "conversion-long",
        displayStatus: "Completed after extended provider reconciliation",
        displaySubtitle:
          "This intentionally long subtitle validates wrapping behavior for receipt confirmation details.",
        xrpAmount: 1234.567891,
      },
      timeline: [
        ...timeline,
        {
          id: "event-long",
          kind: "status",
          title: "Final reconciliation completed with long copy",
          message:
            "This intentionally long message validates wrapping behavior across the receipt timeline summary section.",
          at: "Today, 10:30 AM",
        },
      ],
      loading: false,
      error: "Cached receipt is visible, but refresh had a transient issue.",
      receiptCopied: true,
    }),
    onRefresh: noop,
    onHome: noop,
    onBackToStatus: noop,
    onStartAnother: noop,
    onShareReceipt: noop,
  },
};
