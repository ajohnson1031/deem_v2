import { describe, expect, it } from "vitest";

import { createConversionDetailModel } from "../conversionDetail.model";

const processingConversion = {
  id: "conversion-processing",
  status: "XRP_PURCHASE_PENDING",
  displayStatus: "Purchasing XRP",
  displaySubtitle: "Your card balance is being converted into XRP.",
  processingPercent: 72,
  currentStage: "XRP purchase",
  estimatedCompletionMinutes: 8,
  isTerminal: false,
  sourceAmount: { cents: 7500, currency: "USD" },
  fees: { cents: 199, currency: "USD" },
  netAmount: { cents: 7301, currency: "USD" },
  xrpAmount: 117.83,
};

const completeConversion = {
  ...processingConversion,
  id: "conversion-complete",
  status: "COMPLETED",
  displayStatus: "Completed",
  displaySubtitle: "XRP conversion complete.",
  processingPercent: 100,
  currentStage: "Complete",
  isTerminal: true,
};

describe("createConversionDetailModel", () => {
  it("creates the processing SSOT contract", () => {
    const model = createConversionDetailModel({
      conversionId: "conversion-processing",
      conversion: processingConversion,
      timeline: [],
      loading: false,
      error: null,
      showStartedBanner: true,
      showBankLinkedBanner: false,
    });

    expect(model.title).toBe("Processing");
    expect(model.sections.stepsTitle).toBe("Checklist");
    expect(model.hero?.percent).toBe(72);
    expect(model.complete).toBeNull();
    expect(model.actions.secondaryLabel).toBe("Back to Home");
    expect(model.actions.tertiaryLabel).toBe("Start Another");
    expect(model.actions.canShowReceipt).toBe(false);
  });

  it("creates the conversion complete SSOT contract", () => {
    const model = createConversionDetailModel({
      conversionId: "conversion-complete",
      conversion: completeConversion,
      timeline: [],
      loading: false,
      error: null,
      showStartedBanner: true,
      showBankLinkedBanner: true,
    });

    expect(model.title).toBe("Conversion Complete");
    expect(model.hero).toBeNull();
    expect(model.complete?.title).toBe("Completed");
    expect(model.complete?.subtitle).toBe("XRP received");
    expect(model.complete?.xrpValue).toBe("117.83 XRP");
    expect(model.actions.primaryLabel).toBe("View Receipt");
    expect(model.actions.canShowReceipt).toBe(true);
    expect(model.banners).toEqual([]);
  });
});
