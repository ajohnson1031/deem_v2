import { ConversionStatus } from "@prisma/client";

export const CONVERSION_STATUS = ConversionStatus;

export const TERMINAL_CONVERSION_STATUSES = new Set<ConversionStatus>([
  ConversionStatus.COMPLETED,
  ConversionStatus.FAILED,
  ConversionStatus.CANCELED,
]);

export const ACTIVE_CONVERSION_STATUSES = new Set<ConversionStatus>([
  ConversionStatus.CREATED,
  ConversionStatus.BALANCE_VERIFIED,
  ConversionStatus.QUOTED,
  ConversionStatus.USER_CONFIRMED,
  ConversionStatus.VALUE_CAPTURE_PENDING,
  ConversionStatus.VALUE_CAPTURED,
  ConversionStatus.XRP_PURCHASE_PENDING,
  ConversionStatus.XRP_PURCHASED,
  ConversionStatus.OFFRAMP_PENDING,
  ConversionStatus.PAYOUT_PENDING,
]);

const ALLOWED_TRANSITIONS: Record<ConversionStatus, Set<ConversionStatus>> = {
  [ConversionStatus.CREATED]: new Set([
    ConversionStatus.BALANCE_VERIFIED,
    ConversionStatus.QUOTED,
    ConversionStatus.USER_CONFIRMED,
    ConversionStatus.FAILED,
    ConversionStatus.CANCELED,
  ]),

  [ConversionStatus.BALANCE_VERIFIED]: new Set([
    ConversionStatus.QUOTED,
    ConversionStatus.USER_CONFIRMED,
    ConversionStatus.FAILED,
    ConversionStatus.CANCELED,
  ]),

  [ConversionStatus.QUOTED]: new Set([
    ConversionStatus.USER_CONFIRMED,
    ConversionStatus.FAILED,
    ConversionStatus.CANCELED,
  ]),

  [ConversionStatus.USER_CONFIRMED]: new Set([
    ConversionStatus.VALUE_CAPTURE_PENDING,
    ConversionStatus.VALUE_CAPTURED,
    ConversionStatus.XRP_PURCHASE_PENDING,
    ConversionStatus.FAILED,
    ConversionStatus.CANCELED,
  ]),

  [ConversionStatus.VALUE_CAPTURE_PENDING]: new Set([
    ConversionStatus.VALUE_CAPTURED,
    ConversionStatus.FAILED,
    ConversionStatus.CANCELED,
  ]),

  [ConversionStatus.VALUE_CAPTURED]: new Set([
    ConversionStatus.XRP_PURCHASE_PENDING,
    ConversionStatus.XRP_PURCHASED,
    ConversionStatus.FAILED,
    ConversionStatus.CANCELED,
  ]),

  [ConversionStatus.XRP_PURCHASE_PENDING]: new Set([
    ConversionStatus.XRP_PURCHASED,
    ConversionStatus.FAILED,
    ConversionStatus.CANCELED,
  ]),

  [ConversionStatus.XRP_PURCHASED]: new Set([
    ConversionStatus.OFFRAMP_PENDING,
    ConversionStatus.PAYOUT_PENDING,
    ConversionStatus.COMPLETED,
    ConversionStatus.FAILED,
    ConversionStatus.CANCELED,
  ]),

  [ConversionStatus.OFFRAMP_PENDING]: new Set([
    ConversionStatus.PAYOUT_PENDING,
    ConversionStatus.COMPLETED,
    ConversionStatus.FAILED,
    ConversionStatus.CANCELED,
  ]),

  [ConversionStatus.PAYOUT_PENDING]: new Set([
    ConversionStatus.COMPLETED,
    ConversionStatus.FAILED,
    ConversionStatus.CANCELED,
  ]),

  [ConversionStatus.COMPLETED]: new Set([]),
  [ConversionStatus.FAILED]: new Set([]),
  [ConversionStatus.CANCELED]: new Set([]),
};

export function isTerminalConversionStatus(status?: ConversionStatus | null) {
  if (!status) return false;
  return TERMINAL_CONVERSION_STATUSES.has(status);
}

export function isActiveConversionStatus(status?: ConversionStatus | null) {
  if (!status) return false;
  return ACTIVE_CONVERSION_STATUSES.has(status);
}

export function getAllowedNextStatuses(status: ConversionStatus) {
  return Array.from(ALLOWED_TRANSITIONS[status] ?? []);
}

export function canTransitionConversionStatus(from: ConversionStatus, to: ConversionStatus) {
  if (from === to) return true;
  return ALLOWED_TRANSITIONS[from]?.has(to) ?? false;
}

export function assertValidConversionTransition(from: ConversionStatus, to: ConversionStatus) {
  if (from === to) return;

  if (isTerminalConversionStatus(from)) {
    throw new Error(`TERMINAL_CONVERSION_TRANSITION:${from}->${to}`);
  }

  if (!canTransitionConversionStatus(from, to)) {
    throw new Error(`INVALID_CONVERSION_TRANSITION:${from}->${to}`);
  }
}
