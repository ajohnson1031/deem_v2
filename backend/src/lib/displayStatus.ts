// src/lib/displayStatus.ts
export type ConversionStage =
  | "created"
  | "balance_verified"
  | "quoted"
  | "confirmed"
  | "value_capture"
  | "xrp_purchase"
  | "offramp"
  | "payout"
  | "completed"
  | "failed"
  | "canceled"
  | "processing";

export type ConversionNextAction = "LINK_BANK" | null;

export type DisplayStatus = {
  displayStatus: string;
  displaySubtitle: string;
  processingPercent: number; // 0..100
  percentComplete: number; // 0..100, normalized alias for frontend/product consumers
  requiresBank: boolean;
  isTerminal: boolean;
  currentStage: ConversionStage;
  nextAction: ConversionNextAction;
  estimatedCompletionMinutes: number | null;
};

function displayStatus(args: {
  displayStatus: string;
  displaySubtitle: string;
  processingPercent: number;
  requiresBank: boolean;
  isTerminal: boolean;
  currentStage: ConversionStage;
  nextAction?: ConversionNextAction;
  estimatedCompletionMinutes?: number | null;
}): DisplayStatus {
  return {
    displayStatus: args.displayStatus,
    displaySubtitle: args.displaySubtitle,
    processingPercent: args.processingPercent,
    percentComplete: args.processingPercent,
    requiresBank: args.requiresBank,
    isTerminal: args.isTerminal,
    currentStage: args.currentStage,
    nextAction: args.nextAction ?? null,
    estimatedCompletionMinutes: args.estimatedCompletionMinutes ?? null,
  };
}

export function getDisplayStatus(args: {
  status: string;
  hasBank: boolean;
  failureReason?: string | null;
}): DisplayStatus {
  const { status, hasBank, failureReason } = args;

  const terminal = (s: string) => ["COMPLETED", "FAILED", "CANCELED"].includes(s);

  switch (status) {
    case "CREATED":
      return displayStatus({
        displayStatus: "Created",
        displaySubtitle: "Starting up…",
        processingPercent: 5,
        requiresBank: false,
        isTerminal: false,
        currentStage: "created",
        estimatedCompletionMinutes: 1,
      });

    case "BALANCE_VERIFIED":
      return displayStatus({
        displayStatus: "Balance verified",
        displaySubtitle: "Balance verified",
        processingPercent: 10,
        requiresBank: false,
        isTerminal: false,
        currentStage: "balance_verified",
        estimatedCompletionMinutes: 1,
      });

    case "QUOTED":
      return displayStatus({
        displayStatus: "Quote ready",
        displaySubtitle: "Reviewing quote",
        processingPercent: 15,
        requiresBank: false,
        isTerminal: false,
        currentStage: "quoted",
        estimatedCompletionMinutes: 1,
      });

    case "USER_CONFIRMED":
      return displayStatus({
        displayStatus: "Conversion confirmed",
        displaySubtitle: "Queued for processing",
        processingPercent: 20,
        requiresBank: false,
        isTerminal: false,
        currentStage: "confirmed",
        estimatedCompletionMinutes: 2,
      });

    case "VALUE_CAPTURE_PENDING":
      return displayStatus({
        displayStatus: "Capturing gift card value",
        displaySubtitle: "Capturing value",
        processingPercent: 30,
        requiresBank: false,
        isTerminal: false,
        currentStage: "value_capture",
        estimatedCompletionMinutes: 2,
      });

    case "VALUE_CAPTURED":
      return displayStatus({
        displayStatus: "Gift card value secured",
        displaySubtitle: "Value captured",
        processingPercent: 45,
        requiresBank: false,
        isTerminal: false,
        currentStage: "value_capture",
        estimatedCompletionMinutes: 2,
      });

    case "XRP_PURCHASE_PENDING":
      return displayStatus({
        displayStatus: "Purchasing XRP",
        displaySubtitle: "Buying XRP",
        processingPercent: 55,
        requiresBank: false,
        isTerminal: false,
        currentStage: "xrp_purchase",
        estimatedCompletionMinutes: 3,
      });

    case "XRP_PURCHASED":
      return displayStatus({
        displayStatus: "XRP purchased",
        displaySubtitle: "XRP purchased",
        processingPercent: 65,
        requiresBank: false,
        isTerminal: false,
        currentStage: "xrp_purchase",
        estimatedCompletionMinutes: 2,
      });

    case "OFFRAMP_PENDING":
      return displayStatus({
        displayStatus: "Preparing cashout",
        displaySubtitle: "Preparing cashout",
        processingPercent: 75,
        requiresBank: false,
        isTerminal: false,
        currentStage: "offramp",
        estimatedCompletionMinutes: 3,
      });

    case "PAYOUT_PENDING":
      if (!hasBank) {
        return displayStatus({
          displayStatus: "Waiting for bank account",
          displaySubtitle: "Link a bank to cash out",
          processingPercent: 85,
          requiresBank: true,
          isTerminal: false,
          currentStage: "payout",
          nextAction: "LINK_BANK",
          estimatedCompletionMinutes: null,
        });
      }

      return displayStatus({
        displayStatus: "Sending payout",
        displaySubtitle: "Sending payout",
        processingPercent: 90,
        requiresBank: false,
        isTerminal: false,
        currentStage: "payout",
        estimatedCompletionMinutes: 5,
      });

    case "COMPLETED":
      return displayStatus({
        displayStatus: "Completed",
        displaySubtitle: "Cashout complete",
        processingPercent: 100,
        requiresBank: false,
        isTerminal: true,
        currentStage: "completed",
        estimatedCompletionMinutes: null,
      });

    case "CANCELED":
      return displayStatus({
        displayStatus: "Canceled",
        displaySubtitle: "Conversion canceled",
        processingPercent: 100,
        requiresBank: false,
        isTerminal: true,
        currentStage: "canceled",
        estimatedCompletionMinutes: null,
      });

    case "FAILED":
      return displayStatus({
        displayStatus: "Failed",
        displaySubtitle: failureReason ? `Failed: ${failureReason}` : "Something went wrong",
        processingPercent: 100,
        requiresBank: false,
        isTerminal: true,
        currentStage: "failed",
        estimatedCompletionMinutes: null,
      });

    default:
      return displayStatus({
        displayStatus: "Processing",
        displaySubtitle: "In progress",
        processingPercent: terminal(status) ? 100 : 50,
        requiresBank: false,
        isTerminal: terminal(status),
        currentStage: "processing",
        estimatedCompletionMinutes: terminal(status) ? null : 3,
      });
  }
}
