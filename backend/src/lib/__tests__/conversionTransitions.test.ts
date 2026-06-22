import { ConversionStatus, type Prisma } from "@prisma/client";
import { describe, expect, it, vi } from "vitest";

import { addConversionEvent, transitionConversionStatus } from "../conversionTransitions.js";

function createMockDb({
  currentStatus = ConversionStatus.USER_CONFIRMED,
  failureReason = null,
}: {
  currentStatus?: ConversionStatus;
  failureReason?: string | null;
} = {}) {
  const conversion = {
    findUnique: vi.fn().mockResolvedValue({
      id: "conv_1",
      status: currentStatus,
      failureReason,
    }),
    update: vi.fn().mockImplementation(async ({ data }) => ({
      id: "conv_1",
      status: data.status,
      failureReason: data.failureReason ?? null,
    })),
  };

  const conversionEvent = {
    create: vi.fn().mockResolvedValue({
      id: "event_1",
    }),
  };

  return {
    conversion,
    conversionEvent,
  } as unknown as Prisma.TransactionClient;
}

describe("conversionTransitions", () => {
  it("creates conversion events", async () => {
    const db = createMockDb();

    await addConversionEvent(db, "conv_1", "TEST_EVENT", {
      ok: true,
    });

    expect(db.conversionEvent.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        conversionId: "conv_1",
        type: "TEST_EVENT",
        payload: {
          ok: true,
        },
      }),
    });
  });

  it("updates status and writes STATUS_CHANGED event for valid transition", async () => {
    const db = createMockDb({
      currentStatus: ConversionStatus.USER_CONFIRMED,
    });

    const updated = await transitionConversionStatus({
      db,
      conversionId: "conv_1",
      to: ConversionStatus.VALUE_CAPTURE_PENDING,
    });

    expect(updated).toEqual(
      expect.objectContaining({
        id: "conv_1",
        status: ConversionStatus.VALUE_CAPTURE_PENDING,
      }),
    );

    expect(db.conversion.update).toHaveBeenCalledWith({
      where: { id: "conv_1" },
      data: {
        status: ConversionStatus.VALUE_CAPTURE_PENDING,
        failureReason: null,
      },
    });

    expect(db.conversionEvent.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        conversionId: "conv_1",
        type: "STATUS_CHANGED",
        payload: {
          from: ConversionStatus.USER_CONFIRMED,
          to: ConversionStatus.VALUE_CAPTURE_PENDING,
        },
      }),
    });
  });

  it("includes custom event payload on STATUS_CHANGED event", async () => {
    const db = createMockDb({
      currentStatus: ConversionStatus.XRP_PURCHASE_PENDING,
    });

    await transitionConversionStatus({
      db,
      conversionId: "conv_1",
      to: ConversionStatus.XRP_PURCHASED,
      eventPayload: {
        providerRef: "mock_provider_ref",
      },
    });

    expect(db.conversionEvent.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        conversionId: "conv_1",
        type: "STATUS_CHANGED",
        payload: {
          from: ConversionStatus.XRP_PURCHASE_PENDING,
          to: ConversionStatus.XRP_PURCHASED,
          providerRef: "mock_provider_ref",
        },
      }),
    });
  });

  it("writes FAILED event when transitioning to FAILED", async () => {
    const db = createMockDb({
      currentStatus: ConversionStatus.PAYOUT_PENDING,
    });

    await transitionConversionStatus({
      db,
      conversionId: "conv_1",
      to: ConversionStatus.FAILED,
      failureReason: "PAYOUT_FAILED",
    });

    expect(db.conversion.update).toHaveBeenCalledWith({
      where: { id: "conv_1" },
      data: {
        status: ConversionStatus.FAILED,
        failureReason: "PAYOUT_FAILED",
      },
    });

    expect(db.conversionEvent.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        conversionId: "conv_1",
        type: "FAILED",
        payload: {
          reason: "PAYOUT_FAILED",
        },
      }),
    });
  });

  it("throws if conversion does not exist", async () => {
    const db = createMockDb();
    vi.mocked(db.conversion.findUnique).mockResolvedValueOnce(null);

    await expect(
      transitionConversionStatus({
        db,
        conversionId: "missing",
        to: ConversionStatus.VALUE_CAPTURE_PENDING,
      }),
    ).rejects.toThrow("CONVERSION_NOT_FOUND:missing");
  });

  it("throws before update for invalid transition", async () => {
    const db = createMockDb({
      currentStatus: ConversionStatus.USER_CONFIRMED,
    });

    await expect(
      transitionConversionStatus({
        db,
        conversionId: "conv_1",
        to: ConversionStatus.COMPLETED,
      }),
    ).rejects.toThrow("INVALID_CONVERSION_TRANSITION");

    expect(db.conversion.update).not.toHaveBeenCalled();
  });

  it("throws before update when trying to leave terminal status", async () => {
    const db = createMockDb({
      currentStatus: ConversionStatus.COMPLETED,
    });

    await expect(
      transitionConversionStatus({
        db,
        conversionId: "conv_1",
        to: ConversionStatus.PAYOUT_PENDING,
      }),
    ).rejects.toThrow("TERMINAL_CONVERSION_TRANSITION");

    expect(db.conversion.update).not.toHaveBeenCalled();
  });
});
