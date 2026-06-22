import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";

import { formatDateTime, formatUsd, prettifyStatus } from "@/src/lib/format";
import { shortProviderName } from "./formatters";
import timelineCopy from "./timelineCopy.json";

export type StepState = "done" | "current" | "pending";

export type ProgressStep = {
  key: string;
  title: string;
  subtitle: string;
  state: StepState;
};

export type EventCard = {
  title: string;
  subtitle: string;
  detail?: string | null;
  severity?: "neutral" | "good" | "warn" | "bad";
};

const STATUS_COPY = timelineCopy.status as Record<
  string,
  {
    title: string;
    subtitle: string;
    severity?: EventCard["severity"];
  }
>;

const STEP_COPY = timelineCopy.step as Record<
  string,
  {
    title: string;
    subtitle: string;
  }
>;

const PROVIDER_OP_COPY = timelineCopy.provider as Record<
  string,
  {
    title: string;
    pending: string;
    success: string;
    fail: string;
  }
>;

function eventTime(event: ConversionTimelineItem) {
  return event?.at ? formatDateTime(event.at) : "";
}

function eventRefDetail(event: ConversionTimelineItem, at: string) {
  if (event?.providerRef) return `Reference: ${event.providerRef} • ${at}`;
  return at;
}

function statusCopy(status?: string | null) {
  if (!status) return null;
  return STATUS_COPY[status] ?? null;
}

function stepCopy(step?: string | null) {
  if (!step) return null;
  return STEP_COPY[step] ?? null;
}

function providerCopy(op?: string | null) {
  if (!op) return null;
  return PROVIDER_OP_COPY[op] ?? null;
}

function providerResult(event: ConversionTimelineItem) {
  const raw = event?.result ? String(event.result).toLowerCase() : null;

  if (raw === "ok" || raw === "success" || raw === "succeeded") return "success";
  if (raw === "fail" || raw === "failed" || raw === "error") return "fail";

  return "pending";
}

export function buildProgressSteps(
  conversion: ConversionDto | null | undefined,
  timeline: ConversionTimelineItem[],
): ProgressStep[] {
  const status = conversion?.status ?? "";

  const hasEventType = (type: string) => timeline.some((event) => event?.type === type);

  const hasStatus = (target: string) =>
    timeline.some((event) => event?.kind === "status" && event?.to === target);

  const hasReachedWaitingForBank =
    hasEventType("WAITING_FOR_BANK") ||
    conversion?.requiresBank === true ||
    status === "PAYOUT_PENDING";

  const hasBankAttached = hasEventType("BANK_ATTACHED") || !conversion?.requiresBank;

  const isTerminal = Boolean(conversion?.isTerminal);
  const failed = Boolean(conversion?.failureReason) || status === "FAILED";

  const quoteConfirmedDone = hasStatus("USER_CONFIRMED") || status !== "" || timeline.length > 0;

  const valueCapturedDone =
    hasStatus("VALUE_CAPTURED") ||
    hasEventType("STEP_DONE_VALUE_CAPTURE") ||
    [
      "VALUE_CAPTURED",
      "XRP_PURCHASE_PENDING",
      "XRP_PURCHASED",
      "OFFRAMP_PENDING",
      "PAYOUT_PENDING",
      "COMPLETED",
    ].includes(status);

  const purchaseDone =
    hasStatus("XRP_PURCHASED") ||
    hasEventType("STEP_DONE_XRP_BUY") ||
    ["XRP_PURCHASED", "OFFRAMP_PENDING", "PAYOUT_PENDING", "COMPLETED"].includes(status);

  const offRampDone =
    hasStatus("PAYOUT_PENDING") ||
    hasEventType("STEP_DONE_XRP_SELL") ||
    ["PAYOUT_PENDING", "COMPLETED"].includes(status);

  const payoutDone = hasEventType("STEP_DONE_PAYOUT") || status === "COMPLETED";

  const completedDone = hasStatus("COMPLETED") || status === "COMPLETED";

  const steps: ProgressStep[] = [
    {
      key: "confirmed",
      title: "Conversion confirmed",
      subtitle: "Your quote was accepted and processing has started.",
      state: quoteConfirmedDone ? "done" : "pending",
    },
    {
      key: "capture",
      title: "Gift card value secured",
      subtitle: valueCapturedDone
        ? "The gift card value has been captured."
        : "We’re securing the approved gift card balance.",
      state: valueCapturedDone ? "done" : quoteConfirmedDone ? "current" : "pending",
    },
    {
      key: "purchase",
      title: "XRP purchase",
      subtitle: purchaseDone
        ? "The XRP purchase step completed."
        : "We’re converting the captured value into XRP.",
      state: purchaseDone ? "done" : valueCapturedDone ? "current" : "pending",
    },
    {
      key: "offramp",
      title: "Cashout conversion",
      subtitle: offRampDone
        ? "The XRP cashout conversion completed."
        : "We’re preparing the value for bank payout.",
      state: offRampDone ? "done" : purchaseDone ? "current" : "pending",
    },
    {
      key: "bank",
      title: "Bank destination",
      subtitle: hasBankAttached
        ? "A bank account is attached for cashout."
        : hasReachedWaitingForBank
          ? "We’re waiting for you to link a bank account."
          : "A payout destination may be needed before cashout.",
      state: hasBankAttached ? "done" : hasReachedWaitingForBank ? "current" : "pending",
    },
    {
      key: "payout",
      title: "Bank payout",
      subtitle: payoutDone
        ? "Your payout has been submitted."
        : hasBankAttached
          ? "We’re preparing the transfer to your linked bank."
          : "Payout starts after a bank account is attached.",
      state: payoutDone ? "done" : hasBankAttached && offRampDone ? "current" : "pending",
    },
    {
      key: "complete",
      title: failed ? "Conversion failed" : "Conversion complete",
      subtitle: failed
        ? (conversion?.failureReason ?? "Something went wrong during processing.")
        : completedDone
          ? "The conversion flow is finished."
          : "Finalizing the transaction.",
      state: completedDone || failed ? "done" : payoutDone ? "current" : "pending",
    },
  ];

  if (isTerminal && failed) {
    return steps.map((step) => {
      if (step.key === "complete") {
        return {
          ...step,
          title: "Conversion failed",
          subtitle: conversion?.failureReason ?? "Something went wrong during processing.",
          state: "done" as StepState,
        };
      }

      return step;
    });
  }

  return steps;
}

export function eventToCard(event: ConversionTimelineItem): EventCard {
  const at = eventTime(event);
  const kind = event?.kind ?? "misc";

  if (kind === "status") {
    const copy = statusCopy(event?.to);

    if (copy) {
      return {
        title: copy.title,
        subtitle: copy.subtitle,
        detail: event?.from
          ? `Moved from ${prettifyStatus(event.from)} to ${prettifyStatus(event.to)} • ${at}`
          : at,
        severity: copy.severity ?? "neutral",
      };
    }

    const to = event?.to ? prettifyStatus(event.to) : "Updated";

    return {
      title: `Status updated: ${to}`,
      subtitle: "This conversion moved to the next processing stage.",
      detail: at,
      severity: "neutral",
    };
  }

  if (kind === "step") {
    const copy = stepCopy(event?.step);

    if (copy) {
      return {
        title: copy.title,
        subtitle: copy.subtitle,
        detail: at,
        severity: "good",
      };
    }

    const step = event?.step ? prettifyStatus(event.step) : "Step";

    return {
      title: `${step} completed`,
      subtitle: "This part of the conversion finished successfully.",
      detail: at,
      severity: "good",
    };
  }

  if (kind === "action") {
    const title = event?.title || "Bank account needed";
    const message =
      event?.message ||
      event?.msg ||
      event?.reason ||
      "Link a bank account so we can continue your cashout.";

    return {
      title,
      subtitle: message,
      detail: at,
      severity: "warn",
    };
  }

  if (kind === "bank") {
    const label =
      event?.displayLabel || event?.bankLabel || (event?.masked ? `•••• ${event.masked}` : null);

    return {
      title: "Bank account linked",
      subtitle: label
        ? `Your payout destination is ${label}.`
        : "Your payout destination is now attached.",
      detail: at,
      severity: "good",
    };
  }

  if (kind === "provider") {
    const copy = providerCopy(event?.op);
    const result = providerResult(event);
    const reason = event?.reason ? String(event.reason) : null;

    if (copy) {
      return {
        title: copy.title,
        subtitle: reason ? `${copy.fail} Reason: ${reason}` : copy[result],
        detail: eventRefDetail(event, at),
        severity: result === "fail" || reason ? "warn" : result === "success" ? "good" : "neutral",
      };
    }

    const provider = shortProviderName(event?.provider);
    const op = event?.op ? prettifyStatus(String(event.op)) : "operation";

    return {
      title: `Processing partner update: ${op}`,
      subtitle: reason
        ? `${provider}: ${reason}`
        : result === "success"
          ? `${provider}: completed successfully.`
          : `${provider}: processing…`,
      detail: eventRefDetail(event, at),
      severity: reason ? "warn" : result === "success" ? "good" : "neutral",
    };
  }

  if (kind === "ledger") {
    const op = event?.op ? String(event.op).toUpperCase() : "";
    const amount = event?.amountCents != null ? formatUsd(Number(event.amountCents)) : null;

    if (op === "CREDIT") {
      return {
        title: "Wallet credited",
        subtitle: amount
          ? `A ${amount} credit was recorded for this conversion.`
          : "The XRP value was credited to the custodial wallet.",
        detail: at,
        severity: "good",
      };
    }

    if (op === "DEBIT") {
      return {
        title: "Wallet debited for payout",
        subtitle: amount
          ? `A ${amount} debit was recorded for cashout.`
          : "The XRP value was debited as part of the cashout flow.",
        detail: at,
        severity: "neutral",
      };
    }

    return {
      title: "Wallet ledger updated",
      subtitle: "A funds movement was recorded internally.",
      detail: at,
      severity: "neutral",
    };
  }

  if (kind === "error") {
    const reason = event?.reason ? String(event.reason) : "Unknown error";

    return {
      title: "Conversion failed",
      subtitle: reason,
      detail: at,
      severity: "bad",
    };
  }

  if (kind === "job_error") {
    const err = event?.error ? String(event.error) : "Worker job error";

    return {
      title: "Processing retry needed",
      subtitle: "We hit an internal processing error. The system may retry automatically.",
      detail: `${err}\n\n${at}`,
      severity: "bad",
    };
  }

  if (event?.type === "JOB_COMPLETED") {
    return {
      title: "Processing job completed",
      subtitle: "The background processor finished this run.",
      detail: at,
      severity: "neutral",
    };
  }

  const type = event?.type ? prettifyStatus(String(event.type)) : "Event";

  return {
    title: type,
    subtitle: "Processing update recorded.",
    detail: at,
    severity: "neutral",
  };
}
