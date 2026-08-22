import { ConversionStatus } from "@prisma/client";
import { describe, expect, it } from "vitest";

import {
  assertValidConversionTransition,
  canTransitionConversionStatus,
  getAllowedNextStatuses,
  isActiveConversionStatus,
  isTerminalConversionStatus,
  resolveConversionRefundTarget,
} from "../conversionState.js";

describe("conversionState", () => {
  it("marks terminal statuses correctly", () => {
    expect(isTerminalConversionStatus(ConversionStatus.COMPLETED)).toBe(true);
    expect(isTerminalConversionStatus(ConversionStatus.FAILED)).toBe(true);
    expect(isTerminalConversionStatus(ConversionStatus.CANCELED)).toBe(true);

    expect(isTerminalConversionStatus(ConversionStatus.USER_CONFIRMED)).toBe(false);
    expect(isTerminalConversionStatus(ConversionStatus.PAYOUT_PENDING)).toBe(false);
  });

  it("marks active statuses correctly", () => {
    expect(isActiveConversionStatus(ConversionStatus.CREATED)).toBe(true);
    expect(isActiveConversionStatus(ConversionStatus.USER_CONFIRMED)).toBe(true);
    expect(isActiveConversionStatus(ConversionStatus.XRP_PURCHASED)).toBe(true);
    expect(isActiveConversionStatus(ConversionStatus.PAYOUT_PENDING)).toBe(true);

    expect(isActiveConversionStatus(ConversionStatus.COMPLETED)).toBe(false);
    expect(isActiveConversionStatus(ConversionStatus.FAILED)).toBe(false);
    expect(isActiveConversionStatus(ConversionStatus.CANCELED)).toBe(false);
  });

  it("allows valid forward transitions", () => {
    expect(
      canTransitionConversionStatus(
        ConversionStatus.USER_CONFIRMED,
        ConversionStatus.VALUE_CAPTURE_PENDING,
      ),
    ).toBe(true);

    expect(
      canTransitionConversionStatus(
        ConversionStatus.VALUE_CAPTURE_PENDING,
        ConversionStatus.VALUE_CAPTURED,
      ),
    ).toBe(true);

    expect(
      canTransitionConversionStatus(
        ConversionStatus.VALUE_CAPTURED,
        ConversionStatus.XRP_PURCHASE_PENDING,
      ),
    ).toBe(true);

    expect(
      canTransitionConversionStatus(
        ConversionStatus.XRP_PURCHASE_PENDING,
        ConversionStatus.XRP_PURCHASED,
      ),
    ).toBe(true);

    expect(
      canTransitionConversionStatus(
        ConversionStatus.XRP_PURCHASED,
        ConversionStatus.OFFRAMP_PENDING,
      ),
    ).toBe(true);

    expect(
      canTransitionConversionStatus(
        ConversionStatus.OFFRAMP_PENDING,
        ConversionStatus.PAYOUT_PENDING,
      ),
    ).toBe(true);

    expect(
      canTransitionConversionStatus(ConversionStatus.PAYOUT_PENDING, ConversionStatus.COMPLETED),
    ).toBe(true);
  });

  it("allows failure/cancel transitions from active statuses", () => {
    expect(
      canTransitionConversionStatus(ConversionStatus.USER_CONFIRMED, ConversionStatus.FAILED),
    ).toBe(true);

    expect(
      canTransitionConversionStatus(ConversionStatus.XRP_PURCHASE_PENDING, ConversionStatus.FAILED),
    ).toBe(true);

    expect(
      canTransitionConversionStatus(ConversionStatus.PAYOUT_PENDING, ConversionStatus.CANCELED),
    ).toBe(true);
  });

  it("allows same-status transitions as idempotent no-ops", () => {
    expect(
      canTransitionConversionStatus(
        ConversionStatus.USER_CONFIRMED,
        ConversionStatus.USER_CONFIRMED,
      ),
    ).toBe(true);

    expect(() =>
      assertValidConversionTransition(
        ConversionStatus.USER_CONFIRMED,
        ConversionStatus.USER_CONFIRMED,
      ),
    ).not.toThrow();
  });

  it("rejects invalid jumps", () => {
    expect(
      canTransitionConversionStatus(ConversionStatus.USER_CONFIRMED, ConversionStatus.COMPLETED),
    ).toBe(false);

    expect(() =>
      assertValidConversionTransition(ConversionStatus.USER_CONFIRMED, ConversionStatus.COMPLETED),
    ).toThrow("INVALID_CONVERSION_TRANSITION");
  });

  it("prevents transitions out of terminal statuses", () => {
    expect(() =>
      assertValidConversionTransition(ConversionStatus.COMPLETED, ConversionStatus.PAYOUT_PENDING),
    ).toThrow("TERMINAL_CONVERSION_TRANSITION");

    expect(() =>
      assertValidConversionTransition(ConversionStatus.FAILED, ConversionStatus.USER_CONFIRMED),
    ).toThrow("TERMINAL_CONVERSION_TRANSITION");

    expect(() =>
      assertValidConversionTransition(ConversionStatus.CANCELED, ConversionStatus.USER_CONFIRMED),
    ).toThrow("TERMINAL_CONVERSION_TRANSITION");
  });

  it("returns allowed next statuses", () => {
    expect(getAllowedNextStatuses(ConversionStatus.USER_CONFIRMED)).toEqual(
      expect.arrayContaining([
        ConversionStatus.VALUE_CAPTURE_PENDING,
        ConversionStatus.VALUE_CAPTURED,
        ConversionStatus.XRP_PURCHASE_PENDING,
        ConversionStatus.FAILED,
        ConversionStatus.CANCELED,
      ]),
    );

    expect(getAllowedNextStatuses(ConversionStatus.COMPLETED)).toEqual([]);
  });
});

describe("resolveConversionRefundTarget", () => {
  it("refunds the wallet when the XRP was already sold (payout failed after offramp)", () => {
    expect(resolveConversionRefundTarget({ xrpSold: true, xrpBought: true })).toBe("wallet");
  });

  it("refunds nothing when XRP was bought but not yet sold — the wallet already holds it as compensation", () => {
    expect(resolveConversionRefundTarget({ xrpSold: false, xrpBought: true })).toBe("none");
  });

  it("refunds the gift card when neither purchase nor sale ever happened", () => {
    expect(resolveConversionRefundTarget({ xrpSold: false, xrpBought: false })).toBe("giftCard");
  });
});
