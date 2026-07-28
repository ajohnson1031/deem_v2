import type { Meta, StoryObj } from "@storybook/react";

import type { WithdrawalDto } from "@/src/lib/contracts";
import { createWithdrawalDetailModel } from "@/src/screens/withdrawalDetail";

import { WithdrawalDetailScenario } from "./WithdrawalDetailScenario";

const noop = () => undefined;

const processing: WithdrawalDto = {
  id: "wd_123",
  status: "PROCESSING",
  displayStatus: "Processing",
  displaySubtitle: "Sending your payout…",
  processingPercent: 60,
  isTerminal: false,
  xrpAmount: 145.28,
  fees: { cents: 50, currency: "USD" },
  netAmount: { cents: 9635, currency: "USD" },
  bankAccount: {
    id: "bank-1",
    provider: "Chase",
    displayLabel: "Chase •••• 4321",
    masked: "•••• 4321",
  },
  createdAt: "2026-07-28T09:41:00.000Z",
  updatedAt: "2026-07-28T09:41:05.000Z",
};

const meta = {
  title: "Scenarios/Withdrawal Detail",
  component: WithdrawalDetailScenario,
} satisfies Meta<typeof WithdrawalDetailScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Processing: Story = {
  args: {
    model: createWithdrawalDetailModel({ withdrawal: processing, loading: false, error: null }),
    onGoToWallet: noop,
    onTryAgain: noop,
  },
};

export const Completed: Story = {
  args: {
    model: createWithdrawalDetailModel({
      withdrawal: {
        ...processing,
        status: "COMPLETED",
        displayStatus: "Completed",
        processingPercent: 100,
        isTerminal: true,
      },
      loading: false,
      error: null,
    }),
    onGoToWallet: noop,
    onTryAgain: noop,
  },
};

export const Failed: Story = {
  args: {
    model: createWithdrawalDetailModel({
      withdrawal: {
        ...processing,
        status: "FAILED",
        displayStatus: "Failed",
        processingPercent: 100,
        isTerminal: true,
        failureReason: "PAYOUT_FAILED",
      },
      loading: false,
      error: null,
    }),
    onGoToWallet: noop,
    onTryAgain: noop,
  },
};

export const Loading: Story = {
  args: {
    model: createWithdrawalDetailModel({ withdrawal: null, loading: true, error: null }),
    onGoToWallet: noop,
    onTryAgain: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: createWithdrawalDetailModel({
      withdrawal: {
        ...processing,
        id: "wd_visual_qa",
        status: "FAILED",
        displayStatus: "Failed after provider reconciliation",
        processingPercent: 100,
        isTerminal: true,
        failureReason: "SANDBOX_PAYOUT_FAILED_AFTER_RECONCILIATION_ATTEMPT",
        bankAccount: {
          id: "bank-long",
          provider: "A Very Long Credit Union Name",
          displayLabel: "A Very Long Credit Union Name •••• 9876",
          masked: "•••• 9876",
        },
      },
      loading: false,
      error: "Cached withdrawal is visible, but refresh had a transient issue.",
    }),
    onGoToWallet: noop,
    onTryAgain: noop,
  },
};

export const Ready: Story = Processing;
export const Error: Story = Failed;
