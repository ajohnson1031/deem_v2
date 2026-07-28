import type { Meta, StoryObj } from "@storybook/react";

import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";
import { createConversionDetailModel } from "@/src/screens/conversionDetail";

import { ConversionDetailScenario } from "./ConversionDetailScenario";

const noop = () => undefined;

const conversion: ConversionDto = {
  id: "conversion-123",
  status: "XRP_PURCHASE_PENDING",
  displayStatus: "Purchasing XRP",
  displaySubtitle: "Your card balance is being converted into XRP.",
  processingPercent: 55,
  currentStage: "XRP purchase",
  estimatedCompletionMinutes: 8,
  isTerminal: false,
  sourceAmount: { cents: 2500, currency: "USD" },
  fees: { cents: 199, currency: "USD" },
  netAmount: { cents: 2301, currency: "USD" },
  xrpAmount: 34.515,
};

const timeline: ConversionTimelineItem[] = [
  {
    id: "event-1",
    type: "STATUS_CHANGED",
    title: "Conversion started",
    message: "Your quote was accepted.",
    at: "Today, 9:41 AM",
    to: "USER_CONFIRMED",
  },
  {
    id: "event-2",
    type: "STEP_DONE",
    title: "Card balance captured",
    message: "Gift card balance was verified.",
    at: "Today, 9:42 AM",
    step: "balance",
  },
];

const meta = {
  title: "Scenarios/Conversion Detail",
  component: ConversionDetailScenario,
} satisfies Meta<typeof ConversionDetailScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: "conversion-123",
      conversion,
      timeline,
      loading: false,
      error: null,
      showStartedBanner: true,
      showBankLinkedBanner: false,
    }),
    onRefresh: noop,
    onGoHome: noop,
    onStartAnother: noop,
    onLinkBank: noop,
    onShareReceipt: noop,
    onContactSupport: noop,
  },
};

export const NeedsBank: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: "conversion-bank",
      conversion: {
        ...conversion,
        id: "conversion-bank",
        status: "PAYOUT_PENDING",
        displayStatus: "Bank needed",
        displaySubtitle: "Link a bank account to continue payout.",
        currentStage: "Payout",
        nextAction: "LINK_BANK",
        requiresBank: true,
      },
      timeline,
      loading: false,
      error: null,
      showStartedBanner: false,
      showBankLinkedBanner: false,
    }),
    onRefresh: noop,
    onGoHome: noop,
    onStartAnother: noop,
    onLinkBank: noop,
    onShareReceipt: noop,
    onContactSupport: noop,
  },
};

export const Complete: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: "conversion-complete",
      conversion: {
        ...conversion,
        id: "conversion-complete",
        status: "COMPLETED",
        displayStatus: "Completed",
        displaySubtitle: "XRP conversion complete.",
        processingPercent: 100,
        currentStage: "Complete",
        isTerminal: true,
      },
      timeline,
      loading: false,
      error: null,
      showStartedBanner: false,
      showBankLinkedBanner: true,
    }),
    onRefresh: noop,
    onGoHome: noop,
    onStartAnother: noop,
    onLinkBank: noop,
    onShareReceipt: noop,
    onContactSupport: noop,
  },
};

export const Empty: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: "",
      conversion: null,
      timeline: [],
      loading: false,
      error: null,
      showStartedBanner: false,
      showBankLinkedBanner: false,
    }),
    onRefresh: noop,
    onGoHome: noop,
    onStartAnother: noop,
    onLinkBank: noop,
    onShareReceipt: noop,
    onContactSupport: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: "conversion-loading",
      conversion: null,
      timeline: [],
      loading: true,
      error: null,
      showStartedBanner: false,
      showBankLinkedBanner: false,
    }),
    onRefresh: noop,
    onGoHome: noop,
    onStartAnother: noop,
    onLinkBank: noop,
    onShareReceipt: noop,
    onContactSupport: noop,
  },
};

export const Error: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: "conversion-error",
      conversion: null,
      timeline: [],
      loading: false,
      error: "Unable to load conversion.",
      showStartedBanner: false,
      showBankLinkedBanner: false,
    }),
    onRefresh: noop,
    onGoHome: noop,
    onStartAnother: noop,
    onLinkBank: noop,
    onShareReceipt: noop,
    onContactSupport: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: "conversion-with-a-very-long-identifier-for-layout-validation-1234567890",
      conversion: {
        ...conversion,
        id: "conversion-long",
        status: "FAILED",
        displayStatus: "Failed after provider reconciliation",
        displaySubtitle:
          "This intentionally long subtitle validates wrapping behavior for failure states and detailed conversion summaries.",
        currentStage: "Provider reconciliation",
        failureReason: "Provider declined the request after reconciliation.",
        isTerminal: true,
      },
      timeline: [
        ...timeline,
        {
          id: "event-long",
          type: "FAILED",
          title: "Provider reconciliation failed",
          message:
            "This intentionally long message validates wrapping behavior across grouped timeline updates in the conversion detail screen.",
          at: "Today, 10:14 AM",
          error: "Provider declined the request.",
        },
      ],
      loading: false,
      error: "Cached conversion is visible, but refresh had a transient issue.",
      showStartedBanner: true,
      showBankLinkedBanner: true,
    }),
    onRefresh: noop,
    onGoHome: noop,
    onStartAnother: noop,
    onLinkBank: noop,
    onShareReceipt: noop,
    onContactSupport: noop,
  },
};
