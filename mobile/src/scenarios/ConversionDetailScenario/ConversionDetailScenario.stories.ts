import type { Meta, StoryObj } from "@storybook/react";

import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";
import { createConversionDetailModel } from "@/src/screens/conversionDetail";

import { ConversionDetailScenario } from "./ConversionDetailScenario";

const noop = () => undefined;

const processingConversion: ConversionDto = {
  id: "conversion-1",
  status: "XRP_PURCHASE_PENDING",
  displayStatus: "Purchasing XRP",
  displaySubtitle: "We’re converting the secured gift card value into XRP.",
  processingPercent: 42,
  percentComplete: 42,
  currentStage: "XRP_PURCHASE_PENDING",
  estimatedCompletionMinutes: 4,
  requiresBank: false,
  isTerminal: false,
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
};

const completedConversion: ConversionDto = {
  ...processingConversion,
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
};

const waitingForBankConversion: ConversionDto = {
  ...processingConversion,
  id: "conversion-bank",
  status: "PAYOUT_PENDING",
  displayStatus: "Bank needed",
  displaySubtitle: "Link a bank account to continue the payout.",
  processingPercent: 76,
  percentComplete: 76,
  currentStage: "PAYOUT_PENDING",
  nextAction: "LINK_BANK",
  requiresBank: true,
  isTerminal: false,
};

const failedConversion: ConversionDto = {
  ...processingConversion,
  id: "conversion-failed",
  status: "FAILED",
  displayStatus: "Failed",
  displaySubtitle: "The conversion could not be completed.",
  processingPercent: 100,
  percentComplete: 100,
  currentStage: "FAILED",
  requiresBank: false,
  isTerminal: true,
  failureReason: "Provider declined the value capture request.",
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
    id: "event-2",
    kind: "step",
    type: "STEP_DONE_VALUE_CAPTURE",
    step: "VALUE_CAPTURE",
    at: "2026-07-03T18:01:00.000Z",
  },
  {
    id: "event-3",
    kind: "provider",
    type: "PROVIDER_CALL",
    provider: "gift-card-provider",
    op: "VALUE_CAPTURE",
    result: "ok",
    providerRef: "demo-ref-123",
    at: "2026-07-03T18:02:00.000Z",
  },
];

const meta = {
  title: "Scenarios/ConversionDetail",
  component: ConversionDetailScenario,
} satisfies Meta<typeof ConversionDetailScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Processing: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: processingConversion.id,
      conversion: processingConversion,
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

export const WaitingForBank: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: waitingForBankConversion.id,
      conversion: waitingForBankConversion,
      timeline: [
        ...timeline,
        {
          id: "event-bank",
          kind: "action",
          type: "WAITING_FOR_BANK",
          title: "Bank account needed",
          message: "Link a bank account so we can continue your cashout.",
          at: "2026-07-03T18:03:00.000Z",
        },
      ],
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

export const Completed: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: completedConversion.id,
      conversion: completedConversion,
      timeline: [
        ...timeline,
        {
          id: "event-completed",
          kind: "status",
          type: "STATUS_CHANGED",
          to: "COMPLETED",
          at: "2026-07-03T18:04:00.000Z",
        },
      ],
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
      error: "Unable to load conversion status.",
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

export const Failed: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: failedConversion.id,
      conversion: failedConversion,
      timeline: [
        ...timeline,
        {
          id: "event-failed",
          kind: "status",
          type: "STATUS_CHANGED",
          to: "FAILED",
          reason: "Provider declined the value capture request.",
          at: "2026-07-03T18:04:00.000Z",
        },
      ],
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

export const VisualQA: Story = {
  args: {
    model: createConversionDetailModel({
      conversionId: "conversion-visual-qa",
      conversion: {
        ...processingConversion,
        displaySubtitle:
          "This long subtitle verifies wrapping behavior while the conversion moves through multiple financial processing stages.",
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
      },
      timeline: [
        ...timeline,
        {
          id: "event-long",
          kind: "provider",
          type: "PROVIDER_CALL",
          provider: "Very Long Provider Name For Visual QA",
          op: "XRP_PURCHASE_AND_OFFRAMP_RECONCILIATION",
          result: "pending",
          providerRef: "very-long-reference-id-1234567890",
          at: "2026-07-03T18:05:00.000Z",
        },
      ],
      loading: false,
      error:
        "Background refresh had a transient error, but cached conversion data is still visible.",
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

export const Ready: Story = Processing;
