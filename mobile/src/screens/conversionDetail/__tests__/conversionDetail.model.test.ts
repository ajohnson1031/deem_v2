import { describe, expect, it } from "vitest";

import { createConversionDetailModel, findBankLabelFromTimeline } from "../conversionDetail.model";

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

const failedConversion = {
  ...processingConversion,
  id: "conversion-failed",
  status: "FAILED",
  displayStatus: "Failed",
  displaySubtitle: "Provider could not capture the gift card value.",
  failureReason: "Provider could not capture the gift card value.",
  processingPercent: 100,
  currentStage: "Failed",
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
    expect(model.subtitle).toBe(
      "Your conversion is in progress. You can leave this screen and return anytime.",
    );
    expect(model.sections.stepsTitle).toBe("Checklist");
    expect(model.hero?.percent).toBe(72);
    expect(model.hero?.description).toBe("Deem is converting the secured card value into XRP.");
    expect(model.complete).toBeNull();
    expect(model.actions.secondaryLabel).toBe("Back to Home");
    expect(model.actions.tertiaryLabel).toBe("Start Another");
    expect(model.actions.canShareReceipt).toBe(false);
  });

  it("uses calm started and bank-linked banner copy", () => {
    const model = createConversionDetailModel({
      conversionId: "conversion-processing",
      conversion: processingConversion,
      timeline: [],
      loading: false,
      error: null,
      showStartedBanner: true,
      showBankLinkedBanner: true,
    });

    expect(model.banners.map((banner) => banner.title)).toEqual([
      "Conversion started",
      "Bank linked",
    ]);
    expect(model.banners.map((banner) => banner.message)).toEqual([
      "Your quote was accepted. We’re processing the card value now.",
      "Your payout account is attached and ready.",
    ]);
  });

  it("uses action-needed processing copy when bank linking is required", () => {
    const model = createConversionDetailModel({
      conversionId: "conversion-processing",
      conversion: {
        ...processingConversion,
        requiresBank: true,
        nextAction: "LINK_BANK",
      },
      timeline: [],
      loading: false,
      error: null,
      showStartedBanner: false,
      showBankLinkedBanner: false,
    });

    expect(model.subtitle).toBe("One step needs your attention before payout can continue.");
    expect(model.hero?.description).toBe("Link a bank account so Deem can continue payout.");
    expect(model.actions.primaryLabel).toBe("Link Bank");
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
    expect(model.complete?.subtitle).toBe("XRP received. Your receipt is ready.");
    expect(model.complete?.xrpValue).toBe("117.83 XRP");
    expect(model.complete?.receiptStatusLabel).toBe("Receipt ready");
    expect(model.complete?.receiptDescription).toBe(
      "View the receipt for transaction ID, date, source, destination, and final amount.",
    );
    expect(model.actions.primaryLabel).toBe("Share Receipt");
    expect(model.actions.secondaryLabel).toBe("Back to Home");
    expect(model.actions.canShareReceipt).toBe(true);
    expect(model.actions.isSharingReceipt).toBe(false);
    expect(model.banners).toEqual([]);
  });

  it("reflects live share status in the complete state's primary action", () => {
    const sharing = createConversionDetailModel({
      conversionId: "conversion-complete",
      conversion: completeConversion,
      timeline: [],
      loading: false,
      error: null,
      showStartedBanner: false,
      showBankLinkedBanner: false,
      receiptShareStatus: "sharing",
    });

    expect(sharing.actions.primaryLabel).toBe("Preparing Receipt...");
    expect(sharing.actions.isSharingReceipt).toBe(true);
    expect(sharing.actions.canShareReceipt).toBe(false);

    const shared = createConversionDetailModel({
      conversionId: "conversion-complete",
      conversion: completeConversion,
      timeline: [],
      loading: false,
      error: null,
      showStartedBanner: false,
      showBankLinkedBanner: false,
      receiptShareStatus: "shared",
    });

    expect(shared.actions.primaryLabel).toBe("Receipt Shared");
    expect(shared.actions.isSharingReceipt).toBe(false);
    expect(shared.actions.canShareReceipt).toBe(true);

    const copied = createConversionDetailModel({
      conversionId: "conversion-complete",
      conversion: completeConversion,
      timeline: [],
      loading: false,
      error: null,
      showStartedBanner: false,
      showBankLinkedBanner: false,
      receiptShareStatus: "copied",
    });

    expect(copied.actions.primaryLabel).toBe("Receipt Copied");
  });

  it("creates a failed terminal recovery state without showing fake progress", () => {
    const model = createConversionDetailModel({
      conversionId: "conversion-failed",
      conversion: failedConversion,
      timeline: [],
      loading: false,
      error: null,
      showStartedBanner: true,
      showBankLinkedBanner: true,
    });

    expect(model.title).toBe("Conversion Failed");
    expect(model.subtitle).toBe("This conversion could not be completed.");
    expect(model.stateCard?.title).toBe("Conversion failed");
    expect(model.stateCard?.message).toBe("Provider could not capture the gift card value.");
    expect(model.stateCard?.primaryLabel).toBe("Try again");
    expect(model.stateCard?.secondaryLabel).toBe("Back to Home");
    expect(model.hero).toBeNull();
    expect(model.complete).toBeNull();
    expect(model.banners).toEqual([]);
    expect(model.flags.isFailed).toBe(true);
    expect(model.flags.isTerminal).toBe(true);
  });
});

describe("findBankLabelFromTimeline", () => {
  it("returns null when no bank event is present", () => {
    expect(findBankLabelFromTimeline([])).toBeNull();
  });

  it("prefers displayLabel, then bankLabel, then a masked fallback", () => {
    expect(findBankLabelFromTimeline([{ kind: "bank", displayLabel: "Chase •••• 4321" }])).toBe(
      "Chase •••• 4321",
    );

    expect(findBankLabelFromTimeline([{ kind: "bank", bankLabel: "Chase Checking" }])).toBe(
      "Chase Checking",
    );

    expect(findBankLabelFromTimeline([{ kind: "bank", masked: "4321" }])).toBe("•••• 4321");

    expect(findBankLabelFromTimeline([{ kind: "bank" }])).toBe("Linked bank account");
  });

  it("uses the most recent bank event when multiple are present", () => {
    const label = findBankLabelFromTimeline([
      { kind: "bank", displayLabel: "First Bank" },
      { kind: "bank", displayLabel: "Second Bank" },
    ]);

    expect(label).toBe("Second Bank");
  });
});
