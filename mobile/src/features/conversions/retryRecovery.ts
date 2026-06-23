import type { ConversionDto } from "@/src/lib/contracts";

import retryCopy from "./retryCopy.json";

export type RetryRecoveryKind =
  | "KYC"
  | "VALUE_CAPTURE"
  | "XRP_PURCHASE"
  | "OFFRAMP"
  | "PAYOUT"
  | "UNKNOWN";

export type RetryRecoveryCopy = {
  kind: RetryRecoveryKind;
  title: string;
  message: string;
  primaryLabel: string;
  isRecoverable: boolean;
};

type RetryCopyEntry = {
  title: string;
  message: string;
  primaryLabel: string;
};

const COPY = retryCopy as {
  recoverable: Record<Exclude<RetryRecoveryKind, "UNKNOWN">, RetryCopyEntry>;
  default: RetryCopyEntry;
};

function normalizedReason(conversion: ConversionDto | null | undefined) {
  return String(conversion?.failureReason ?? conversion?.displaySubtitle ?? "").toUpperCase();
}

export function getRetryRecoveryKind(
  conversion: ConversionDto | null | undefined,
): RetryRecoveryKind {
  const reason = normalizedReason(conversion);

  if (!reason && conversion?.status !== "FAILED") return "UNKNOWN";

  if (reason.includes("KYC")) return "KYC";
  if (reason.includes("VALUE_CAPTURE")) return "VALUE_CAPTURE";
  if (reason.includes("XRP_PURCHASE")) return "XRP_PURCHASE";
  if (reason.includes("OFFRAMP")) return "OFFRAMP";
  if (reason.includes("PAYOUT")) return "PAYOUT";

  return "UNKNOWN";
}

export function getRetryRecoveryCopy(
  conversion: ConversionDto | null | undefined,
): RetryRecoveryCopy | null {
  const failed = conversion?.status === "FAILED" || Boolean(conversion?.failureReason);

  if (!failed) return null;

  const kind = getRetryRecoveryKind(conversion);

  if (kind !== "UNKNOWN") {
    return {
      kind,
      ...COPY.recoverable[kind],
      isRecoverable: true,
    };
  }

  return {
    kind,
    ...COPY.default,
    isRecoverable: false,
  };
}
